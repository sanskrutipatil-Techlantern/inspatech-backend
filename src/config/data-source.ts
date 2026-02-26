import "reflect-metadata";
import { DataSource } from "typeorm";
import { env } from "./env"

import { User } from "../entities/user.entity";
import { Role } from "../entities/role.entity";
import { UserRole } from "../entities/user-role.entity";
import { Customer } from "../entities/customer.entity";
import { Challan } from "../entities/challan.entity";
import { ChallanItem } from "../entities/challan-item.entity";
import { Job } from "../entities/job.entity";
import { Machine } from "../entities/machine.entity";
import { Engineer } from "../entities/engineer.entity";
import { MachineAllocation } from "../entities/machine-allocation.entity";
import { EngineerAllocation } from "../entities/engineer-allocation.entity";
import { InspectionRecord } from "../entities/inspection-record.entity";
import { InspectionReport } from "../entities/inspection-report.entity";
import { Invoice } from "../entities/invoice.entity";
import { Payment } from "../entities/payment.entity";
import { AuditLog } from "../entities/audit-log.entity";
import { JobStatusHistory } from "../entities/job-status-history.entity";
import { File } from "../entities/file.entity";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: env.db.host,
  port: env.db.port,
  username: env.db.user,
  password: env.db.password,
  database: env.db.name,
  synchronize: false,
  logging: false,
  entities: [User,
    Role,
    UserRole,
    Customer, 
    Challan, 
    ChallanItem, 
    Job, Machine, 
    Engineer,
    MachineAllocation,
    EngineerAllocation, 
    InspectionRecord, 
    InspectionReport, 
    Invoice, 
    Payment, 
    AuditLog, 
    JobStatusHistory, 
    File],
  migrations: ["src/migrations/**/*.ts"]
});
