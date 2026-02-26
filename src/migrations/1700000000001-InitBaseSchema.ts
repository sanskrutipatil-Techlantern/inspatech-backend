import { MigrationInterface, QueryRunner } from "typeorm";

export class InitBaseSchema1700000000001 implements MigrationInterface {
  name = "InitBaseSchema1700000000001";

  public async up(queryRunner: QueryRunner): Promise<void> {

    /* =========================
       EXTENSIONS
    ========================== */
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`);

    /* =========================
       USERS & RBAC
    ========================== */
    await queryRunner.query(`
      CREATE TABLE users (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        name VARCHAR NOT NULL,
        email VARCHAR UNIQUE NOT NULL,
        phone VARCHAR,
        password_hash TEXT NOT NULL,
        is_active BOOLEAN DEFAULT true,
        created_at TIMESTAMP DEFAULT now()
      )
    `);

    await queryRunner.query(`
      CREATE TABLE roles (
        id SERIAL PRIMARY KEY,
        role_name VARCHAR UNIQUE NOT NULL
      )
    `);

    await queryRunner.query(`
      CREATE TABLE user_roles (
        user_id UUID REFERENCES users(id) ON DELETE CASCADE,
        role_id INT REFERENCES roles(id) ON DELETE CASCADE,
        PRIMARY KEY (user_id, role_id)
      )
    `);

    /* =========================
       CUSTOMERS
    ========================== */
    await queryRunner.query(`
      CREATE TABLE customers (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        company_name VARCHAR NOT NULL,
        contact_person VARCHAR,
        email VARCHAR,
        phone VARCHAR,
        billing_address TEXT,
        created_at TIMESTAMP DEFAULT now()
      )
    `);

    /* =========================
       FILE STORAGE (POLYMORPHIC)
    ========================== */
    await queryRunner.query(`
      CREATE TABLE files (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        file_name VARCHAR NOT NULL,
        file_type VARCHAR NOT NULL,
        file_path TEXT NOT NULL,
        entity_type VARCHAR,
        entity_id UUID,
        uploaded_by UUID REFERENCES users(id),
        uploaded_at TIMESTAMP DEFAULT now()
      )
    `);

    /* =========================
       CHALLANS
    ========================== */
    await queryRunner.query(`
      CREATE TABLE challans (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        customer_id UUID REFERENCES customers(id),

        challan_number VARCHAR NOT NULL,
        challan_date DATE NOT NULL,
        po_number VARCHAR,

        challan_source VARCHAR
          CHECK (challan_source IN ('OCR_UPLOAD','MANUAL_ENTRY'))
          NOT NULL,

        challan_file_id UUID REFERENCES files(id),
        ocr_raw_data JSONB,

        priority VARCHAR
          CHECK (priority IN ('LOW','MEDIUM','HIGH'))
          DEFAULT 'MEDIUM',

        remarks TEXT,
        verification_remarks TEXT,
        rejection_reason TEXT,

        entered_by UUID REFERENCES users(id),
        verified_by UUID REFERENCES users(id),
        verified_at TIMESTAMP,

        status VARCHAR
          CHECK (status IN ('PENDING_VERIFICATION','VERIFIED','REJECTED'))
          DEFAULT 'PENDING_VERIFICATION',

        created_at TIMESTAMP DEFAULT now()
      )
    `);

    /* =========================
       CHALLAN ITEMS
    ========================== */
    await queryRunner.query(`
      CREATE TABLE challan_items (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        challan_id UUID REFERENCES challans(id) ON DELETE CASCADE,

        part_number VARCHAR NOT NULL,
        description TEXT,
        specifications TEXT,
        quantity INT NOT NULL CHECK (quantity > 0),
        inspection_type VARCHAR NOT NULL,

        created_at TIMESTAMP DEFAULT now(),
        UNIQUE (challan_id, part_number)
      )
    `);

    /* =========================
       JOBS
    ========================== */
    await queryRunner.query(`
      CREATE TABLE jobs (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        job_code VARCHAR UNIQUE NOT NULL,
        job_title VARCHAR NOT NULL,

        customer_id UUID REFERENCES customers(id),
        challan_id UUID REFERENCES challans(id) ON DELETE RESTRICT,

        priority VARCHAR
          CHECK (priority IN ('LOW','MEDIUM','HIGH'))
          DEFAULT 'MEDIUM',

        status VARCHAR
          CHECK (status IN (
            'JOB_CREATED',
            'MACHINE_ASSIGNED',
            'ENGINEER_ASSIGNED',
            'INSPECTION_COMPLETED',
            'REPORT_APPROVED',
            'INVOICED',
            'PAID',
            'CLOSED'
          ))
          NOT NULL,

        created_at TIMESTAMP DEFAULT now(),
        completed_at TIMESTAMP
      )
    `);

    /* =========================
       MACHINES & ENGINEERS
    ========================== */
    await queryRunner.query(`
      CREATE TABLE machines (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        machine_name VARCHAR NOT NULL,
        machine_type VARCHAR NOT NULL,
        capability JSONB,
        status VARCHAR
          CHECK (status IN ('IDLE','BUSY','MAINTENANCE'))
          DEFAULT 'IDLE',
        created_at TIMESTAMP DEFAULT now()
      )
    `);

    await queryRunner.query(`
      CREATE TABLE engineers (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        user_id UUID REFERENCES users(id),
        skills JSONB,
        shift VARCHAR CHECK (shift IN ('DAY','NIGHT')),
        is_active BOOLEAN DEFAULT true
      )
    `);

    /* =========================
       ALLOCATIONS
    ========================== */
    await queryRunner.query(`
      CREATE TABLE machine_allocations (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        job_id UUID REFERENCES jobs(id),
        machine_id UUID REFERENCES machines(id),
        assigned_by UUID REFERENCES users(id),
        assignment_type VARCHAR CHECK (assignment_type IN ('AUTO','MANUAL')),
        assigned_at TIMESTAMP DEFAULT now(),
        remarks TEXT
      )
    `);

    await queryRunner.query(`
      CREATE TABLE engineer_allocations (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        job_id UUID REFERENCES jobs(id),
        engineer_id UUID REFERENCES engineers(id),
        assigned_by UUID REFERENCES users(id),
        assignment_type VARCHAR CHECK (assignment_type IN ('AUTO','MANUAL')),
        assigned_at TIMESTAMP DEFAULT now(),
        remarks TEXT
      )
    `);

    /* =========================
       INSPECTION
    ========================== */
    await queryRunner.query(`
      CREATE TABLE inspection_records (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        job_id UUID REFERENCES jobs(id),
        parameter_name VARCHAR NOT NULL,
        measured_value VARCHAR NOT NULL,
        unit VARCHAR,
        recorded_by UUID REFERENCES users(id),
        recorded_at TIMESTAMP DEFAULT now()
      )
    `);

    await queryRunner.query(`
      CREATE TABLE inspection_reports (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        job_id UUID REFERENCES jobs(id),
        version INT NOT NULL,
        result VARCHAR CHECK (result IN ('PASS','FAIL','CONDITIONAL')),
        report_file_id UUID REFERENCES files(id),
        created_by UUID REFERENCES users(id),
        approved_by UUID REFERENCES users(id),
        approved_at TIMESTAMP,
        is_locked BOOLEAN DEFAULT false,
        status VARCHAR
          CHECK (status IN ('DRAFT','APPROVED','REJECTED'))
          DEFAULT 'DRAFT',
        created_at TIMESTAMP DEFAULT now()
      )
    `);

    /* =========================
       INVOICES & PAYMENTS
    ========================== */
    await queryRunner.query(`
      CREATE TABLE invoices (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        job_id UUID REFERENCES jobs(id),

        invoice_number VARCHAR UNIQUE NOT NULL,
        po_number VARCHAR,

        amount DECIMAL NOT NULL,
        tax DECIMAL NOT NULL,
        total_amount DECIMAL NOT NULL,
        paid_amount DECIMAL DEFAULT 0 CHECK (paid_amount >= 0),

        status VARCHAR
          CHECK (status IN ('GENERATED','SENT','PAID','CANCELLED'))
          DEFAULT 'GENERATED',

        generated_by UUID REFERENCES users(id),
        generated_at TIMESTAMP DEFAULT now(),
        issued_at TIMESTAMP DEFAULT now(),
        due_date DATE
      )
    `);

    await queryRunner.query(`
      CREATE TABLE payments (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        invoice_id UUID REFERENCES invoices(id),
        payment_date DATE NOT NULL,
        amount DECIMAL NOT NULL,
        payment_mode VARCHAR,
        recorded_by UUID REFERENCES users(id),
        remarks TEXT
      )
    `);

    /* =========================
       AUDIT & HISTORY
    ========================== */
    await queryRunner.query(`
      CREATE TABLE audit_logs (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        entity_type VARCHAR NOT NULL,
        entity_id UUID NOT NULL,
        action VARCHAR NOT NULL,
        old_value JSONB,
        new_value JSONB,
        performed_by UUID REFERENCES users(id),
        performed_at TIMESTAMP DEFAULT now()
      )
    `);

    await queryRunner.query(`
      CREATE TABLE job_status_history (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        job_id UUID REFERENCES jobs(id),
        status VARCHAR NOT NULL,
        changed_by UUID REFERENCES users(id),
        changed_at TIMESTAMP DEFAULT now()
      )
    `);

    /* =========================
       INDEXES
    ========================== */
    await queryRunner.query(`CREATE INDEX idx_challans_customer ON challans(customer_id)`);
    await queryRunner.query(`CREATE INDEX idx_challans_status ON challans(status)`);
    await queryRunner.query(`CREATE INDEX idx_jobs_customer ON jobs(customer_id)`);
    await queryRunner.query(`CREATE INDEX idx_jobs_status ON jobs(status)`);
    await queryRunner.query(`CREATE INDEX idx_invoices_job ON invoices(job_id)`);
    await queryRunner.query(`CREATE INDEX idx_payments_invoice ON payments(invoice_id)`);
    await queryRunner.query(`CREATE INDEX idx_files_entity ON files(entity_type, entity_id)`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS job_status_history`);
    await queryRunner.query(`DROP TABLE IF EXISTS audit_logs`);
    await queryRunner.query(`DROP TABLE IF EXISTS payments`);
    await queryRunner.query(`DROP TABLE IF EXISTS invoices`);
    await queryRunner.query(`DROP TABLE IF EXISTS inspection_reports`);
    await queryRunner.query(`DROP TABLE IF EXISTS inspection_records`);
    await queryRunner.query(`DROP TABLE IF EXISTS engineer_allocations`);
    await queryRunner.query(`DROP TABLE IF EXISTS machine_allocations`);
    await queryRunner.query(`DROP TABLE IF EXISTS engineers`);
    await queryRunner.query(`DROP TABLE IF EXISTS machines`);
    await queryRunner.query(`DROP TABLE IF EXISTS jobs`);
    await queryRunner.query(`DROP TABLE IF EXISTS challan_items`);
    await queryRunner.query(`DROP TABLE IF EXISTS challans`);
    await queryRunner.query(`DROP TABLE IF EXISTS files`);
    await queryRunner.query(`DROP TABLE IF EXISTS customers`);
    await queryRunner.query(`DROP TABLE IF EXISTS user_roles`);
    await queryRunner.query(`DROP TABLE IF EXISTS roles`);
    await queryRunner.query(`DROP TABLE IF EXISTS users`);
  }
}
