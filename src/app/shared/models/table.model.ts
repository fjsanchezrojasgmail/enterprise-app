import { TableRecord } from "../../core/layout/table/model/table-record";
import { UserRecord } from "../../core/layout/table/model/user-record";

export type TableType = 'user' | 'record' | 'client';

export type TableData = TableRecord | UserRecord;

export type TableColumnType =
  | 'text'
  | 'number'
  | 'date'
  | 'currency'
  | 'boolean'
  | 'badge';

export interface TableColumn<T> {
  field: keyof T;
  header: string;
  type?: TableColumnType;
  sortable?: boolean;
  filterable?: boolean;
  visible?: boolean;
  width?: string;
}

export interface TableAction<T> {
  label: string;
  icon: string;
  severity?: 'primary' | 'secondary' | 'success' | 'info'
    | 'warn' | 'danger' | 'contrast';
  visible?: (row: T) => boolean;
  action: (row: T) => void;
}

export interface TableConfig<T> {
  title?: string;
  columns: TableColumn<T>[];
  data: T[];
  actions?: TableAction<T>[];
  globalFilterFields?: (keyof T)[];
  paginator?: boolean;
  rows?: number;
  rowsPerPageOptions?: number[];
  showActions?: boolean;
}
