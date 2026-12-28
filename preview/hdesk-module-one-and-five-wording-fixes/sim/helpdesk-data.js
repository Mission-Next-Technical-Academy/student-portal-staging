/* Mission Next IT Help Desk simulator fixtures.
 * All people, domains, devices, logs, and tickets are fictional. This file is
 * deliberately separate from the shared platform catalogue so the Help Desk
 * environment can evolve without changing portal/content architecture. */

const HD_ORG = {
  name: 'Northstar Distribution Group',
  domain: 'northstar.example',
  netbios: 'NORTHSTAR',
  departments: ['Human Resources', 'Finance', 'Operations', 'Information Technology', 'Cybersecurity', 'Executive Office', 'Logistics', 'Sales', 'Customer Service', 'Marketing', 'Front Desk', 'Claims'],
  supportTiers: [
    { tier:'Tier 1', owner:'Service Desk', scope:'Intake, identity verification, standard requests, endpoint and connectivity triage' },
    { tier:'Tier 2', owner:'Enterprise Support', scope:'Windows, Active Directory, Group Policy, servers, VPN, file and print services' },
    { tier:'Tier 3', owner:'Infrastructure / Security / App teams', scope:'Production changes, architecture, security incidents, vendor defects' },
  ],
  // Northstar SLA targets (Module 2's table). Only the Enterprise Map shows
  // this list; the clock on a ticket is ui/helpdesk.js (HD_SN_SLA on matrix
  // tickets, hdSlaMinutes on older ones).
  slas: [
    { priority:'P1', response:'15 minutes', resolve:'4 hours', tell:'Service Desk lead immediately; Major Incident process' },
    { priority:'P2', response:'30 minutes', resolve:'8 hours', tell:'Team lead if 50% of SLA used with no plan' },
    { priority:'P3', response:'4 business hours', resolve:'2 business days', tell:'—' },
    { priority:'P4', response:'1 business day', resolve:'5 business days', tell:'—' },
    { priority:'P5', response:'2 business days', resolve:'By agreement', tell:'—' },
  ],
};

// employeeId: the ID on each person's directory record (KB-0024 checks it
// when verifying a caller). Synthetic, like everything in this file.
const HD_USERS = [
  { id:'u-1001', employeeId:'E-30418', phone:'ext. 4102', name:'Maya Chen', username:'mchen', email:'maya.chen@northstar.example', department:'Operations', title:'Operations Analyst', ou:'OU=Operations,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:18, groups:['GG-Operations-Users','GG-ERP-Operations'], manager:'Caleb Wright', mfa:'Registered' },
  { id:'u-1002', employeeId:'E-31207', phone:'ext. 4210', name:'Elena Ruiz', username:'eruiz', email:'elena.ruiz@northstar.example', department:'Logistics', title:'Logistics Coordinator', ou:'OU=Logistics,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:42, groups:['GG-Logistics-Users','GG-Warehouse-Print'], manager:'Monica Hall', mfa:'Registered' },
  { id:'u-1003', employeeId:'E-32655', phone:'ext. 4318', name:'Noah Williams', username:'nwilliams', email:'noah.williams@northstar.example', department:'Sales', title:'Account Executive', ou:'OU=Sales,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:7, groups:['GG-Sales-Users','GG-CRM-Users'], manager:'Tara Singh', mfa:'Registered' },
  { id:'u-1004', employeeId:'E-33091', phone:'ext. 4426', name:'Priya Shah', username:'pshah', email:'priya.shah@northstar.example', department:'Human Resources', title:'HR Generalist', ou:'OU=Human Resources,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:61, groups:['GG-HR-Users','GG-HR-Readers'], manager:'Owen Brooks', mfa:'Registered' },
  { id:'u-1005', employeeId:'E-34172', phone:'ext. 4417', name:'Jordan Bell', username:'jbell', email:'jordan.bell@northstar.example', department:'Finance', title:'Financial Analyst', ou:'OU=Finance,OU=Users,DC=northstar,DC=example', enabled:true, locked:true, passwordAge:3, groups:['GG-Finance-Users','GG-Finance-Contributors'], manager:'Ava Robinson', mfa:'Registered' },
  { id:'u-1006', employeeId:'E-35540', phone:'ext. 4534', name:'Grace Kim', username:'gkim', email:'grace.kim@northstar.example', department:'Human Resources', title:'Recruiting Coordinator', ou:'OU=Human Resources,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:23, groups:['GG-HR-Users'], manager:'Owen Brooks', mfa:'Registered' },
  { id:'u-1007', employeeId:'E-36213', phone:'ext. 4642', name:'Luis Ortega', username:'lortega', email:'luis.ortega@northstar.example', department:'Sales', title:'Sales Development Rep', ou:'OU=Sales,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:1, groups:['GG-Sales-Users','GG-CRM-Users'], manager:'Tara Singh', mfa:'Registered' },
  { id:'u-1008', employeeId:'E-37386', phone:'ext. 4750', name:'Sofia Martin', username:'smartin', email:'sofia.martin@northstar.example', department:'Operations', title:'Shift Supervisor', ou:'OU=Operations,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:12, groups:['GG-Operations-Users','GG-ERP-Operations'], manager:'Caleb Wright', mfa:'Registered' },
  { id:'u-1009', employeeId:'E-38024', phone:'ext. 4858', name:'Amir Patel', username:'apatel', email:'amir.patel@northstar.example', department:'Operations', title:'Inventory Planner', ou:'OU=Operations,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:29, groups:['GG-Operations-Users','GG-Operations-Drive'], manager:'Caleb Wright', mfa:'Registered' },
  { id:'u-1010', employeeId:'E-39167', phone:'ext. 4966 · mobile 407-555-0187', name:'Dina Foster', username:'dfoster', email:'dina.foster@northstar.example', department:'Executive Office', title:'Executive Assistant', ou:'OU=Executive Office,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:9, groups:['GG-Executive-Users'], manager:'Evelyn Reed', mfa:'Registered' },
  { id:'u-1011', employeeId:'E-40519', phone:'ext. 4174', name:'Evan Parker', username:'eparker', email:'evan.parker@northstar.example', department:'Finance', title:'Payroll Specialist', ou:'OU=Finance,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:34, groups:['GG-Finance-Users','GG-Payroll-Print'], manager:'Ava Robinson', mfa:'Registered' },
  { id:'u-1012', employeeId:'E-41733', phone:'ext. 4282', name:'Riley Morgan', username:'rmorgan', email:'riley.morgan@northstar.example', department:'Information Technology', title:'Service Desk Technician', ou:'OU=IT,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:15, groups:['GG-IT-Users','GG-ServiceDesk-T1'], manager:'Morgan Lee', mfa:'Registered' },
  { id:'u-1013', employeeId:'E-42856', phone:'ext. 4391', name:'Sam Rivera', username:'srivera', email:'sam.rivera@northstar.example', department:'Customer Service', title:'Customer Service Representative', ou:'OU=Customer Service,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:21, groups:['GG-CustomerService-Users'], manager:'Nadia Flores', mfa:'Registered' },
  { id:'u-1014', employeeId:'E-43190', phone:'ext. 4463', name:'Leah Brooks', username:'lbrooks', email:'leah.brooks@northstar.example', department:'Marketing', title:'Marketing Coordinator', ou:'OU=Marketing,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:96, groups:['GG-Marketing-Users'], manager:'Owen Price', mfa:'Registered' },
  { id:'u-1015', employeeId:'E-44027', phone:'ext. 4315', name:'Ravi Shah', username:'rshah', email:'ravi.shah@northstar.example', department:'Sales', title:'Account Manager', ou:'OU=Sales,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:40, groups:['GG-Sales-Users','GG-CRM-Users'], manager:'Tara Singh', mfa:'Registered' },
  { id:'u-1016', employeeId:'E-45308', phone:'ext. 4501 · mobile 407-555-0142', name:'Martin Alvarez', username:'ralvarez', email:'martin.alvarez@northstar.example', department:'Executive Office', title:'Chief Financial Officer', ou:'OU=Executive Office,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:52, groups:['GG-Executive-Users','GG-Finance-Users'], manager:'Evelyn Reed', mfa:'Registered' },
  { id:'u-1017', employeeId:'E-46415', phone:'ext. 4687', name:'Hana Okafor', username:'hokafor', email:'hana.okafor@northstar.example', department:'Customer Service', title:'Customer Service Representative', ou:'OU=Customer Service,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:33, groups:['GG-CustomerService-Users'], manager:'Nadia Flores', mfa:'Registered' },
  { id:'u-1018', employeeId:'E-47521', phone:'ext. 4325', name:'Omar Haddad', username:'ohaddad', email:'omar.haddad@northstar.example', department:'Sales', title:'Field Sales Manager', ou:'OU=Sales,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:26, groups:['GG-Sales-Users','GG-CRM-Users'], manager:'Tara Singh', mfa:'Registered' },
  { id:'u-1019', employeeId:'E-48634', phone:'ext. 4326', name:'Nina Patel', username:'npatel', email:'nina.patel@northstar.example', department:'Sales', title:'Sales Assistant', ou:'OU=Sales,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:2, groups:['GG-Sales-Users'], manager:'Omar Haddad', mfa:'Registered' },
  { id:'u-1020', employeeId:'E-49748', phone:'ext. 4472', name:'Marcus Lee', username:'mlee', email:'marcus.lee@northstar.example', department:'Marketing', title:'Marketing Specialist', ou:'OU=Marketing,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:57, groups:['GG-Marketing-Users'], manager:'Owen Price', mfa:'Registered' },
  { id:'u-1021', employeeId:'E-50862', phone:'ext. 4105', name:'Ines Calder', username:'icalder', email:'ines.calder@northstar.example', department:'Front Desk', title:'Receptionist', ou:'OU=Front Desk,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:19, groups:['GG-FrontDesk-Users'], manager:'Caleb Wright', mfa:'Registered' },
  { id:'u-1022', employeeId:'E-51274', phone:'ext. 4229', name:'Monica Hall', username:'mhall', email:'monica.hall@northstar.example', department:'Logistics', title:'Logistics Manager', ou:'OU=Logistics,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:27, groups:['GG-Logistics-Users','GG-Warehouse-Print'], manager:'Caleb Wright', mfa:'Registered' },
  { id:'u-1023', employeeId:'E-52146', phone:'ext. 4577', name:'Wes Turner', username:'wturner', email:'wes.turner@northstar.example', department:'Marketing', title:'Marketing Specialist', ou:'OU=Marketing,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:31, groups:['GG-Marketing-Users'], manager:'Owen Price', mfa:'Registered' },
  { id:'u-1024', employeeId:'E-53259', phone:'ext. 4339', name:'Priya Nair', username:'pnair', email:'priya.nair@northstar.example', department:'Sales', title:'Account Executive', ou:'OU=Sales,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:14, groups:['GG-Sales-Users','GG-CRM-Users'], manager:'Tara Singh', mfa:'Registered' },
  { id:'u-1025', employeeId:'E-54371', phone:'ext. 4502', name:'Karen Holt', username:'kholt', email:'karen.holt@northstar.example', department:'Executive Office', title:'Executive Assistant to the CFO', ou:'OU=Executive Office,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:22, groups:['GG-Executive-Users'], manager:'Martin Alvarez', mfa:'Registered' },
  { id:'u-1026', employeeId:'E-55484', phone:'ext. 4620', name:'Teresa Vance', username:'tvance', email:'teresa.vance@northstar.example', department:'Information Technology', title:'Messaging & Collaboration Lead', ou:'OU=IT,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:38, groups:['GG-IT-Users'], manager:'Morgan Lee', mfa:'Registered' },
  { id:'u-1027', employeeId:'E-56597', phone:'ext. 4631', name:'Jamie Ortiz', username:'jortiz', email:'jamie.ortiz@northstar.example', department:'Information Technology', title:'Collaboration Engineer', ou:'OU=IT,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:45, groups:['GG-IT-Users'], manager:'Teresa Vance', mfa:'Registered' },
  // Module 4 (key its-02): Ana Torres (ticket 4-D) and Theo Grant, a user only.
  { id:'u-1028', employeeId:'E-57612', phone:'ext. 4718 · works from home', name:'Ana Torres', username:'ana.torres', email:'ana.torres@northstar.example', department:'Claims', title:'Claims Processor', ou:'OU=Claims,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:17, groups:['GG-Claims-Users'], manager:'Caleb Wright', mfa:'Registered' },
  { id:'u-1029', employeeId:'E-58735', phone:'ext. 4233', name:'Theo Grant', username:'tgrant', email:'theo.grant@northstar.example', department:'Logistics', title:'Logistics Coordinator', ou:'OU=Logistics,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:5, groups:['GG-Logistics-Users'], manager:'Monica Hall', mfa:'Registered' },
  // Module 5 (key its-03): Lisa Park (ticket 5-B), a user only.
  { id:'u-1030', employeeId:'E-59846', phone:'ext. 4183', name:'Lisa Park', username:'lpark', email:'lisa.park@northstar.example', department:'Finance', title:'Financial Analyst', ou:'OU=Finance,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:11, groups:['GG-Finance-Users'], manager:'Ava Robinson', mfa:'Registered' },
  // Module 6 (key its-07): Leo Brandt (ticket 6-A), Tom Becker (6-B) and Hannah Cole (6-C), users only.
  { id:'u-1031', employeeId:'E-60957', phone:'ext. 4192', name:'Leo Brandt', username:'lbrandt', email:'lbrandt@northstar.example', department:'Finance', title:'Budget Analyst', ou:'OU=Finance,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:23, groups:['GG-Finance-Users'], manager:'Ava Robinson', mfa:'Registered' },
  { id:'u-1032', employeeId:'E-62068', phone:'ext. 4247', name:'Tom Becker', username:'tbecker', email:'tbecker@northstar.example', department:'Sales', title:'Account Executive', ou:'OU=Sales,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:31, groups:['GG-Sales-Users'], manager:'Tara Singh', mfa:'Registered' },
  { id:'u-1033', employeeId:'E-63179', phone:'ext. 4358', name:'Hannah Cole', username:'hcole', email:'hcole@northstar.example', department:'Operations', title:'Purchasing Coordinator', ou:'OU=Operations,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:14, groups:['GG-Operations-Users'], manager:'Caleb Wright', mfa:'Registered' },
];

const HD_GROUPS = [
  { name:'GG-HR-Readers', scope:'Global', type:'Security', members:8, resource:'HR shared folder · Read' },
  { name:'GG-HR-Contributors', scope:'Global', type:'Security', members:4, resource:'HR shared folder · Modify' },
  { name:'GG-Finance-Contributors', scope:'Global', type:'Security', members:11, resource:'Finance shared folder · Modify' },
  { name:'GG-Operations-Drive', scope:'Global', type:'Security', members:35, resource:'Operations drive mapping' },
  { name:'GG-CRM-Users', scope:'Global', type:'Security', members:48, resource:'CRM application access' },
  { name:'GG-Payroll-Print', scope:'Global', type:'Security', members:6, resource:'Payroll secure printer' },
  { name:'DL-All-Staff', scope:'Universal', type:'Distribution', members:214, resource:'All-staff messaging' },
  { name:'GG-ServiceDesk-T1', scope:'Global', type:'Security', members:7, resource:'Delegated password reset and unlock' },
];

const HD_COMPUTERS = [
  { name:'NS-LT-0042', user:'Maya Chen', os:'Windows 11 Enterprise 24H2', ip:'10.20.10.42', ou:'OU=Operations,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'2 minutes ago', health:'Healthy' },
  { name:'NS-LT-0068', user:'Elena Ruiz', os:'Windows 11 Enterprise 24H2', ip:'10.20.30.68', ou:'OU=Logistics,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'4 minutes ago', health:'Driver warning' },
  { name:'NS-LT-0081', user:'Noah Williams', os:'Windows 11 Enterprise 23H2', ip:'10.20.40.81', ou:'OU=Sales,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'6 minutes ago', health:'Profile warning' },
  { name:'NS-LT-0094', user:'Priya Shah', os:'Windows 11 Enterprise 24H2', ip:'169.254.44.19', ou:'OU=Human Resources,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'1 minute ago', health:'Network warning' },
  { name:'NS-LT-0117', user:'Jordan Bell', os:'Windows 11 Enterprise 24H2', ip:'10.20.20.117', ou:'OU=Finance,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'1 minute ago', health:'Account lockout source' },
  { name:'NS-LT-0131', user:'Sofia Martin', os:'Windows 11 Enterprise 24H2', ip:'10.20.10.131', ou:'CN=Computers', trust:'Broken', bitlocker:'Protected', lastSeen:'3 minutes ago', health:'Domain trust failed' },
  { name:'NS-LT-0145', user:'Amir Patel', os:'Windows 11 Enterprise 24H2', ip:'10.20.10.145', ou:'CN=Computers', trust:'Healthy', bitlocker:'Protected', lastSeen:'9 minutes ago', health:'Policy scope warning' },
  { name:'NS-WS-0204', user:'Dina Foster', os:'Windows 11 Enterprise 24H2', ip:'10.20.50.204', ou:'OU=Executive Office,OU=Workstations', trust:'Healthy', bitlocker:'Recovery', lastSeen:'18 minutes ago', health:'BitLocker recovery' },
  { name:'NS-LT-0215', user:'Ravi Shah', os:'Windows 11 Enterprise 24H2', ip:'10.20.40.215', ou:'OU=Sales,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'12 minutes ago', health:'Healthy' },
  { name:'NS-LT-0188', user:'Hana Okafor', os:'Windows 11 Enterprise 24H2', ip:'10.20.60.188', ou:'OU=Customer Service,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'3 minutes ago', health:'Healthy' },
  { name:'NS-LT-0154', user:'Luis Ortega', os:'Windows 11 Enterprise 24H2', ip:'10.20.40.154', ou:'OU=Sales,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'5 minutes ago', health:'Healthy' },
  { name:'NS-LT-0236', user:'Wes Turner', os:'Windows 11 Enterprise 24H2', ip:'10.20.70.236', ou:'OU=Marketing,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'7 minutes ago', health:'Disk warning' },
  { name:'NS-LT-0291', user:'Priya Nair', os:'Windows 11 Enterprise 24H2', ip:'10.20.40.191', ou:'OU=Sales,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'2 minutes ago', health:'Healthy' },
  // Module 4 (key its-02) practice computers. NS-LT-0244 is a Service Desk
  // test laptop with no user, for Lab 4.11's peripheral steps.
  { name:'NS-LT-0205', user:'Grace Kim', os:'Windows 11 Enterprise 24H2', ip:'10.20.70.105', ou:'OU=Human Resources,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'3 minutes ago', health:'Healthy' },
  { name:'NS-LT-0183', user:'Omar Haddad', os:'Windows 11 Enterprise 24H2', ip:'10.20.40.183', ou:'OU=Sales,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'6 minutes ago', health:'Healthy' },
  { name:'NS-WS-0101', user:'Ines Calder', os:'Windows 11 Enterprise 24H2', ip:'10.20.10.101', ou:'OU=Front Desk,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'1 minute ago', health:'Healthy' },
  { name:'NS-LT-0244', user:'Service Desk (test laptop)', os:'Windows 11 Enterprise 24H2', ip:'10.20.10.244', ou:'OU=IT,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'Now', health:'Driver warning' },
  // Module 5 (key its-03) computers
  { name:'NS-WS-0277', user:'Noah Williams', os:'Windows 11 Enterprise 24H2', ip:'10.20.40.77', ou:'OU=Sales,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'4 minutes ago', health:'Healthy' },
  { name:'NS-LT-0099', user:'Dina Foster', os:'Windows 11 Enterprise 24H2', ip:'10.20.50.99', ou:'OU=Executive Office,OU=Workstations', trust:'Healthy', bitlocker:'Recovery', lastSeen:'9 minutes ago', health:'BitLocker recovery' },
  { name:'NS-LT-0150', user:'Lisa Park', os:'Windows 11 Enterprise 24H2', ip:'10.20.20.150', ou:'OU=Finance,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'2 minutes ago', health:'Healthy' },
  { name:'NS-LT-0118', user:'Evan Parker', os:'Windows 11 Enterprise 24H2', ip:'10.20.20.118', ou:'OU=Finance,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'3 minutes ago', health:'Healthy' },
  // Module 6 (key its-07) computers
  { name:'NS-WS-0233', user:'Leah Brooks', os:'Windows 11 Enterprise 24H2', ip:'10.20.70.233', ou:'OU=Marketing,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'2 minutes ago', health:'Healthy' },
  { name:'NS-LT-0252', user:'Leo Brandt', os:'Windows 11 Enterprise 24H2', ip:'10.20.20.252', ou:'OU=Finance,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'3 minutes ago', health:'Healthy' },
  { name:'NS-LT-0241', user:'Tom Becker', os:'Windows 11 Enterprise 24H2', ip:'10.20.40.241', ou:'OU=Sales,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'1 minute ago', health:'Healthy' },
  { name:'NS-WS-0318', user:'Hannah Cole', os:'Windows 11 Enterprise 24H2', ip:'10.20.10.218', ou:'OU=Operations,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'4 minutes ago', health:'Healthy' },
];

const HD_SERVERS = [
  { name:'NS-DC01', role:'Domain Controller · DNS', os:'Windows Server', ip:'10.20.0.10', status:'Online', cpu:'18%', memory:'46%', service:'AD DS / DNS healthy' },
  { name:'NS-DC02', role:'Domain Controller · DNS', os:'Windows Server', ip:'10.20.0.11', status:'Online', cpu:'14%', memory:'41%', service:'AD DS / DNS healthy' },
  { name:'NS-DHCP01', role:'DHCP Server', os:'Windows Server Core', ip:'10.20.0.20', status:'Online', cpu:'8%', memory:'31%', service:'Scope 78% utilized' },
  { name:'NS-FILE01', role:'File Server', os:'Windows Server', ip:'10.20.0.30', status:'Online', cpu:'22%', memory:'63%', service:'SMB healthy · Finance ACL warning' },
  { name:'NS-PRINT01', role:'Print Server', os:'Windows Server', ip:'10.20.0.40', status:'Degraded', cpu:'12%', memory:'39%', service:'Spooler stopped · driver fault' },
  { name:'NS-APP01', role:'Enterprise Application', os:'Windows Server Core', ip:'10.20.0.50', status:'Degraded', cpu:'27%', memory:'55%', service:'TLS certificate expired' },
];

const HD_DNS_RECORDS = [
  { name:'dc01', type:'A', value:'10.20.0.10', zone:'northstar.example', ttl:'3600', status:'Healthy' },
  { name:'dc02', type:'A', value:'10.20.0.11', zone:'northstar.example', ttl:'3600', status:'Healthy' },
  { name:'files', type:'A', value:'10.20.0.30', zone:'northstar.example', ttl:'3600', status:'Healthy' },
  { name:'print', type:'A', value:'10.20.0.40', zone:'northstar.example', ttl:'3600', status:'Healthy' },
  { name:'purchasing', type:'CNAME', value:'ns-app01.northstar.example', zone:'northstar.example', ttl:'300', status:'Healthy' },
  { name:'vpn', type:'A', value:'198.51.100.24', zone:'northstar.example', ttl:'300', status:'Healthy' },
  { name:'legacy-erp', type:'A', value:'10.20.0.77', zone:'northstar.example', ttl:'3600', status:'Stale' },
];

const HD_DHCP_SCOPES = [
  { name:'Corporate Clients', range:'10.20.10.50–10.20.10.240', vlan:'10', leased:162, free:29, utilization:'85%', status:'Active' },
  { name:'Finance', range:'10.20.20.50–10.20.20.180', vlan:'20', leased:94, free:37, utilization:'72%', status:'Active' },
  { name:'Warehouse', range:'10.20.30.50–10.20.30.220', vlan:'30', leased:133, free:38, utilization:'78%', status:'Active' },
  { name:'Guest Wi-Fi', range:'10.20.90.20–10.20.90.240', vlan:'90', leased:209, free:12, utilization:'95%', status:'Warning' },
];

const HD_PRINTERS = [
  { name:'NS-FIN-PRN01', server:'NS-PRINT01', location:'Finance · 3rd floor', driver:'Universal PCL 6 v4.2', queue:0, status:'Ready', group:'GG-Finance-Users' },
  { name:'NS-PAY-SECURE', server:'NS-PRINT01', location:'Payroll secure room', driver:'SecurePrint v7.1', queue:0, status:'Ready', group:'GG-Payroll-Print' },
  { name:'NS-WH-LABEL01', server:'NS-PRINT01', location:'Warehouse dock A', driver:'LabelPro 3.8', queue:17, status:'Error', group:'GG-Warehouse-Print' },
  { name:'NS-HR-MFP01', server:'NS-PRINT01', location:'HR · 2nd floor', driver:'Universal PCL 6 v4.2', queue:1, status:'Ready', group:'GG-HR-Users' },
  { name:'NS-CS-PRN02', server:'NS-PRINT01', location:'Customer Service · 1st floor', driver:'Universal PCL 6 v4.2', queue:0, status:'Ready', group:'GG-CustomerService-Users' },
  // Module 4 (key its-02): direct-IP printers with no print server. Each PC
  // adds them by address (Standard TCP/IP); the addresses are in each
  // ticket's machine state (console.machines).
  { name:'NS-HR-LABEL01', server:'None (direct IP)', location:'HR · 2nd floor', driver:'Generic Label Printer', queue:0, status:'Ready', group:'GG-HR-Users' },
  { name:'RECEPTION-BADGE', server:'None (direct IP)', location:'Front Desk · lobby', driver:'Generic Label Printer', queue:0, status:'Ready', group:'GG-FrontDesk-Users' },
];

const HD_GPOS = [
  { name:'Default Domain Policy', link:'northstar.example', scope:'Authenticated Users', status:'Enabled', version:'U:12 / C:18', purpose:'Password and account policy' },
  { name:'Workstation Security Baseline', link:'OU=Workstations', scope:'Domain Computers', status:'Enabled', version:'U:0 / C:44', purpose:'Firewall, Defender, lock screen, audit policy' },
  { name:'Operations Drive Mapping', link:'OU=Operations', scope:'GG-Operations-Drive', status:'Enabled', version:'U:9 / C:0', purpose:'Maps O: to \\NS-FILE01\Operations' },
  { name:'Finance Printer Deployment', link:'OU=Finance', scope:'GG-Finance-Users', status:'Enabled', version:'U:7 / C:0', purpose:'Deploys NS-FIN-PRN01' },
  { name:'Restrict Control Panel', link:'OU=Kiosk Devices', scope:'Kiosk Computers', status:'Enabled', version:'U:6 / C:2', purpose:'Removes unsupported configuration access' },
];

const HD_SECURITY_ALERTS = [
  { id:'SEC-401', severity:'High', user:'Luis Ortega', device:'NS-LT-0154', title:'Credential phishing reported', signal:'Lookalike sign-in page after shipping email', status:'Needs escalation', owner:'Unassigned', shifts:['prove'] },
  { id:'SEC-402', severity:'High', user:'Noah Williams', device:'NS-LT-0081', title:'Unexpected MFA prompts', signal:'Three prompts and one unfamiliar sign-in', firstSeen:'Today 06:41', status:'Needs escalation', owner:'Security Operations (SOC)', shifts:['prove:its-09'] },
  { id:'SEC-403', severity:'Medium', user:'Jordan Bell', device:'NS-LT-0117', title:'Repeated account lockouts', signal:'Bad-password events from scheduled task', status:'Investigating', owner:'Service Desk' },
  { id:'SEC-404', severity:'Medium', user:'Elena Ruiz', device:'NS-LT-0068', title:'Endpoint protection disabled', signal:'Protection service stopped after driver install', status:'Investigating', owner:'Endpoint Team' },
];

const HD_KB_ARTICLES = [
  { id:'KB-0012', title:'Diagnose an APIPA address on Windows', category:'Networking', updated:'2026-08-02', audience:'Service Desk', summary:'Validate link state, DHCP reachability, conflicting adapters, and lease renewal before network escalation.' },
  { id:'KB-0024', title:'Account unlock, password reset and caller verification', category:'Identity', updated:'2026-11-09', audience:'Service Desk', summary:'1. Verify the caller before any account action (an unlock, a password reset or an access change): call them back on the phone number in the User Directory, never a number the caller gives you, and confirm their employee ID matches the directory record. A name and department are not verification. 2. Never ask for, type or write down a user\'s password, for any reason. 3. Forgotten password: once the caller is verified, send them to the self-service password reset page (linked on the sign-in screen) and stay on the line while they set a new one. The help desk never tells a user a password or sets one for them. 4. Locked account: once the caller is verified, unlock the account once, then ask the user to sign in slowly with Caps Lock off and confirm they are in. 5. If the lockout comes back within a day, escalate to Tier 2 to find its source. 6. Tier 2 only: find the lockout source. Event 4740 on a domain controller names the caller computer. Correct a stale stored credential there through the approved workflow: Set-ScheduledTask -TaskName <task> -User <DOMAIN\\user> (or schtasks /Change /TN <task> /RU <DOMAIN\\user>) opens a secure prompt on the user\'s own screen, where the user types their current password. Then unlock once and confirm no new 4740 after the task\'s next run. 7. A caller you can\'t verify (or who refuses the callback): make no account change. Log the ticket with Category Security › Suspicious request, set Caller to Unverified, and assign it to Security Operations (SOC) with the caller\'s exact words, number and time.' },
  { id:'KB-0031', title:'Mapped drive missing after device replacement', category:'Group Policy', updated:'2026-07-22', audience:'Tier 2', summary:'Check user groups, computer OU, policy scope, gpresult evidence, and token refresh.' },
  { id:'KB-0044', title:'Print queue triage without deleting evidence', category:'Printing', updated:'2026-08-06', audience:'Tier 1 / Tier 2', summary:'Isolate client, queue, driver, port, and device while preserving confidential jobs.' },
  { id:'KB-0050', title:'Security incident warm-handoff template', category:'Security', updated:'2026-08-27', audience:'All Support', keywords:'security · incident · SOC · handoff · phishing · malware · ransom · scam · compromise · stolen · USB · evidence', summary:'1. Use this when anything might be a security incident: a phish someone reported, clicked or typed into; prompts or sign-ins a user didn\'t start; a malware alert or a ransom note; someone else on a PC; a lost or stolen device; a found USB drive. When in doubt, use it. A false alarm costs minutes. 2. First, stop. Don\'t fix, clean, delete, reset, reinstall or power off anything. Ask the user to stop too. 3. Contain only as this says. Active remote access or a ransom note: ask the user to unplug the network cable and turn Wi-Fi off, and to leave the computer on (memory holds evidence). A company phone or laptop that\'s lost or stolen: lock it in Intune, then Security Operations decides what happens next (KB-0099 where it is available). Anything else: no containment until the SOC asks. 4. Assign the ticket to Security Operations (SOC) and set the priority from the matrix (most are P2). 5. Call them (Warm handoff) every time you assign a ticket to them, at any priority. When several tickets report the same thing, link them under one parent and call once about the parent. Read them the eight fields, which are also your work note. Reported: the facts in the user\'s words · what the user did (clicked, typed, approved, installed, plugged in) · the times. Tried: the indicators (sender, subject, link, IP address, alert, file or tool name) · where the evidence is kept (the mailbox, the PC, the envelope) · what you contained. Result: the impact (whose account or device, what data or money is at risk). Next action: what you\'re asking the SOC to do, and by when. 6. Tell the user who will contact them and roughly when, what not to do (click, delete, call back, power off), and that they\'re not in trouble. 7. Then do only what the SOC asks. Password resets, session revokes, MFA changes and wipes are the SOC\'s decisions.' },
  { id:'KB-0071', title:'Damaged laptop: loaner and escalation', category:'Hardware', updated:'2026-11-15', audience:'Service Desk', summary:'Tier 1 does not repair hardware. 1. Collect the asset tag and what happened, such as a dropped laptop or a cracked screen (when, how, and whether the laptop still starts). 2. If any glass is loose or sharp, tell the user to stop using the laptop now. 3. Ask whether their files are saved somewhere other than the laptop. 4. Verify the user before handing over a loaner (KB-0024): call them back on the number in the User Directory and confirm their employee ID. 5. Offer a loaner so the user can keep working. 6. Escalate to Desktop Support (Tier 2) for repair or replacement, with everything you collected. Never promise a repair date: Desktop Support sets it.' },
  { id:'KB-0059', title:'Add a department printer to a user\'s laptop', category:'Hardware', updated:'2026-11-15', audience:'Service Desk', practiceOnly:true, keywords:'add printer · printer missing · printer not in list · team printer · department printer · add device · Settings › Printers & scanners · NS-CS-PRN02', summary:'Department printers are added on the user\'s laptop from Settings. No admin rights are needed. 1. Ask which printer the user needs and what they see when they try to print. 2. On the user\'s laptop, open Settings › Printers & scanners and select Add device. 3. Choose the printer by its name. The Customer Service printer is NS-CS-PRN02. 4. Ask the user to print a test page and confirm it printed. 5. If the printer isn\'t in the list, stop there and escalate to Desktop Support (Tier 2) with the laptop\'s asset tag and the printer\'s name. Never ask for the user\'s password or sign in as the user.' },
  { id:'KB-0062', title:'Calendar delegate access', category:'Messaging', updated:'2026-11-19', audience:'Service Desk', practiceOnly:true, keywords:'calendar delegate access · delegate · assistant · calendar · book meetings · see calendar · meeting invitations · Editor (delegate) · mailbox owner approval', summary:'Tier 1 may grant delegate access once the mailbox owner approves the request. 1. Confirm the person never had access. That makes it a request, not a fault. 2. Convert it to the catalog item "Calendar delegate access" with Requested for, Mailbox and Permission. 3. Wait for the mailbox owner\'s approval on the request. An approval made in the portal while signed in needs no callback. A request by phone, chat or email is verified with KB-0024 first. 4. Grant the permission asked for and no more. Editor (delegate) lets the delegate see the calendar and book meetings. 5. Ask the owner whether the delegate should also receive meeting invitations. 6. Tell both people it can take up to an hour to appear, then confirm with the delegate.' },
  { id:'KB-0063', title:'Several people in one area lose Wi-Fi', category:'Networking', updated:'2026-11-19', audience:'Service Desk', practiceOnly:true, keywords:'wifi · Wi-Fi · wifi no internet · no internet · wireless · several people · whole floor · whole area · same area · network cable · Wi-Fi down', summary:'1. Ask whether other people in the same area have the same problem, and whether desks on a network cable still work. 2. One person only: have them turn Wi-Fi off and on and restart the laptop. If it still fails, escalate to Desktop Support with the laptop\'s asset tag. 3. Several people in one area: the cause is the network, not the laptops. Link the tickets to one parent and escalate the parent to Network Operations with the area, the start time and the business impact. 4. Never restart network equipment yourself.' },
  { id:'KB-0064', title:'Outlook isn\'t sending: check Work Offline', category:'Messaging', updated:'2026-11-21', audience:'Service Desk', practiceOnly:true, keywords:'outlook not sending · outlook isn\'t sending · email not sending · emails stuck · Outbox · Working Offline · Work Offline · Send/Receive · Disconnected · new Outlook · proposal', summary:'1. Ask the user to look at the bottom of the Outlook window. If it says "Working Offline", Outlook has been switched to hold mail in the Outbox. 2. Classic Outlook: on the Send/Receive tab, the Work Offline button is highlighted. Have the user click it once to turn it off, then click Send/Receive All Folders. 3. New Outlook has no Work Offline button. If it shows "Disconnected", have the user sign out of Outlook and back in. If it still won\'t connect, escalate to Messaging & Collaboration. 4. Confirm: the Outbox empties, and a test email from the user reaches you. 5. Show the user where the button is, so they can fix it next time.' },
  { id:'KB-0066', title:'Replacement laptops: standard models, lead times and approval', category:'Hardware', updated:'2026-11-21', audience:'Service Desk', practiceOnly:true, keywords:'replacement laptop · laptop lead time · lead time · replacement · broken laptop · lost laptop · new laptop · executive laptop · standard model · non-standard model · 16-inch · approval · VIP · catalog item', summary:'1. A broken or lost laptop is an incident. The replacement is a request: open the catalog item for it from the incident and keep both records open. Set Requested for to the person who will use the device. 2. Standard models are kept in stock. Desktop Support sets one up in about 3 hours. Ask them before you tell the user a time: they set it. 3. A non-standard model needs the IT manager\'s approval on the request before it is ordered, and takes about 5 business days to arrive. Put that model on the request and set Approval to Requested. 4. Offer the standard model now and the non-standard one later if it is approved. 5. An executive\'s ticket gets the VIP flag and a faster response. The steps are the same: verify before any device handover (KB-0024), and approvals still apply.' },
  { id:'KB-0067', title:'Disk health warning on a laptop', category:'Hardware', updated:'2026-11-21', audience:'Service Desk', practiceOnly:true, keywords:'disk warning · disk health · Device health · health card · storage errors · slow laptop · laptop very slow · clicking noise · OneDrive backup · warm handoff', summary:'1. A disk health warning on a device\'s health card means the storage is reporting errors and may fail. Tier 1 doesn\'t repair it or run repair tools. 2. Check the card\'s OneDrive line: if the last backup isn\'t today, ask the user to stop saving new work to the laptop. 3. Escalate to Desktop Support (Tier 2) with the asset tag, when the slowness started and any deadline the user has. If the deadline is today, use a warm handoff. 4. Never promise a repair time: Desktop Support sets it.' },
  { id:'KB-0083', title:'Releasing a BitLocker recovery key', category:'Windows', updated:'2026-11-24', audience:'Service Desk', practiceOnly:true, keywords:'bitlocker · recovery key · BitLocker recovery · recovery screen · Key ID · blue screen asking for a key · enter the recovery key · Active Directory · BitLocker Recovery tab', summary:'Tier 1 may release a recovery key only this way. 1. Verify the caller with KB-0024 first, every time: call back on the number in the directory and confirm the employee ID. A deadline or a senior title doesn\'t change this. 2. Ask the user to read the Key ID on the recovery screen (the first 8 characters). 3. Open Active Directory › Computers, find the computer by its name and open its BitLocker Recovery tab. Find the stored key with the same Key ID. A device can hold more than one key. A key whose ID doesn\'t match won\'t work and is never read out. (Module 7 covers the rest of Active Directory, and Module 8 covers Entra.) 4. Read the 48-digit key aloud in groups of six while the user types it. Never send it by email, chat or text. 5. Confirm Windows loads. 6. In the work note, record that the key was released and its Key ID, never the key itself, and ask Desktop Support to rotate it. If the caller can\'t be verified, or no stored key matches: release nothing and escalate to Desktop Support.' },
  { id:'KB-0084', title:'Slow start-up: what to check and what Tier 1 may change', category:'Windows', updated:'2026-11-24', audience:'Service Desk', practiceOnly:true, keywords:'slow · startup · slow start · slow computer · slow pc · slow to start · slow to open · takes forever · freezing · Event ID 100 · boot time · Task Manager · startup apps · Software Catalog', summary:'1. Ask when it started and whether it is one device. 2. Measure it: Event Viewer › Applications and Services Logs › Microsoft › Windows › Diagnostics-Performance › Operational, Event ID 100, gives the last boot time. 3. Open Task Manager › Startup apps and read each app’s publisher and startup impact. Tier 1 may disable a startup app the user doesn’t need at sign-in; disabling doesn’t uninstall it. 4. Check that each app is approved: the Software Catalog lists every approved app. An app that isn’t in the catalog isn’t approved. Disable its startup entry, uninstall it from Settings › Apps › Installed apps (never by deleting its files), and offer the user the approved alternative from the catalog. 5. Restart and read Event ID 100 again. 6. Resetting or reinstalling Windows is never a first step for a slow start. It is a Tier 2 decision after the lighter steps fail. 7. After you remove an app that is not approved, check three places for what it left behind. Task Manager › Startup apps: an entry that is still there. Task Scheduler: a task with the app’s name; disable it and note it in the ticket (KB-0116). Services: a Windows service the app switched to Disabled; set it back and start it (KB-0116).' },
  { id:'KB-0090', title:'"You\'ve been signed in with a temporary profile"', category:'Windows', updated:'2026-11-24', audience:'Service Desk', practiceOnly:true, keywords:'temporary profile · blank desktop · signed in with a temporary profile · desktop is empty · shortcuts missing · default background · Outlook asking to set up · User Profile Service · 1511 · 1515', summary:'1. Tell the user their files are very likely still there, and ask them not to save new files or set up Outlook: anything saved in a temporary profile is lost at sign-out. 2. Confirm it: the notification, and Event Viewer › Windows Logs › Application, User Profile Service Event ID 1511 (often with 1515). 3. Tier 1 step: sign out and restart once. Sometimes the profile loads normally. 4. Confirm the data is safe: the user\'s folder under C:\\Users still holds their Desktop and Documents. 5. Still on a temporary profile: escalate to Desktop Support with the event IDs and the fact that the files are present. Profile registry repairs are Tier 2. Never delete the profile folder, and never reset the password: this is a profile problem, not an account problem.' },
  { id:'KB-0072', title:'Virtual desktop stuck on a black screen or spinner', category:'Virtual desktops', updated:'2026-12-28', audience:'Service Desk', practiceOnly:true, keywords:'virtual desktop · VDI · black screen · spinner · spinning circle · stuck · frozen · hung session · Disconnected · Log off session · pool · work desktop', summary:'1. A virtual desktop runs on a server. Restarting the user’s laptop, or closing and reopening the window, doesn’t restart it. 2. Check the pool first. If only one session is stuck and the others are Active, it isn’t a pool outage. If several users in one pool are stuck, stop: set Impact 2, link the tickets and escalate to Server & Identity. 3. One user, with a session shown as Disconnected or hung: tell them that unsaved work in that session may be lost, and get their OK. 4. Click Log off session on that user’s session only. Never restart the pool or the host: that is a Tier 2 action that drops everyone. 5. Ask the user to reconnect, and confirm the desktop loads. 6. Record the consent and its time in the work note.' },
  { id:'KB-0079', title:'OneDrive shows a red X: files that won\'t sync', category:'Cloud storage', updated:'2026-11-24', audience:'Service Desk', practiceOnly:true, keywords:'onedrive red x · red x · sync · sync problems · onedrive · files not backing up · path too long · invalid characters · View sync problems · green tick', summary:'1. The user\'s files are still on their computer. Say so first. 2. Click the OneDrive icon › View sync problems and read the cause it names. 3. An invalid character in the name (" * : < > ? / \\ |): rename the file. 4. A full path longer than 400 characters: shorten a folder name or move the file up. 5. Storage full: free space or request more. 6. Signed out: sign in again. 7. Confirm the file shows a green tick and appears on OneDrive on the web. 8. Don\'t unlink or reset OneDrive first, and never delete the file to clear the error: unlinking can create duplicates, and deleting loses the user\'s work.' },
];
// Module 6 (key its-07): KB-0058 with the software sentence in place of the
// printer one, and KB-0080. Module 1's Prove shift has its own KB-0058 and
// Module 6's Prove shift its own copies of both, so these are never in
// HD_KB_ARTICLES (bin/its-curriculum-check.js keeps Prove articles out of the
// shared Practice list): only Module 6's two sets carry them (kbArticles,
// ui/helpdesk.js hdKbArticles).
const HD_ITS07_KB_ARTICLES = [
  { id:'KB-0080', title:'Unwanted browser extensions and apps (PUA)', category:'Endpoint security', updated:'2026-11-24', audience:'Service Desk', practiceOnly:true, keywords:'extension · extensions · toolbar · pua · browser slow · unwanted app · potentially unwanted · Extensions page · Protection history · Allowed threats · quick scan', summary:'Approved Chrome extensions at Northstar: Microsoft Single Sign On, Northstar Password Manager, Adobe Acrobat, Microsoft Editor. Anything else is removed, and the user can ask for it with a software request. 1. Open the browser\'s Extensions page and compare it with the list above. 2. Remove any extension that isn\'t on it. 3. Open Windows Security › Protection history. If an item says "Allowed", open Allowed threats and choose Don\'t allow, then choose Remove for it under Virus & threat protection › Current threats. 4. Run a quick scan and confirm real-time protection is on. 5. Tell the user how it got there and how to avoid it. 6. Stop and escalate to Security Operations if Defender names malware instead of a PUA (a trojan, ransomware, a script that ran), or if security tools were switched off. 7. Never turn off real-time protection or add an exclusion.' },
  { id:'KB-0058', title:'Local administrator rights on managed devices', category:'Endpoint policy', updated:'2026-11-24', audience:'All Support', practiceOnly:true, keywords:'admin · admin password · administrator · local admin · uac · install · software · Company Portal · software request · Software Catalog', summary:'Local admin rights are never granted to standard users. Exceptions need a Cybersecurity exception request, and a manager can\'t approve one. Software in the Software Catalog installs from Company Portal with no admin rights. Software that isn\'t in the catalog needs a software request. Never type an admin password into a user\'s installer.' },
];
// Module 7 (key its-05): KB-0100 to KB-0102. They are practice-only, so a Prove
// shift never gets them, and they are never in HD_KB_ARTICLES: only Module 7's
// two sets carry them (kbArticles, ui/helpdesk.js hdKbArticles). KB-0031 stays in
// HD_KB_ARTICLES, unchanged, and 7-A finds it by "mapped drive" or "drive missing".
const HD_ITS05_KB_ARTICLES = [
  { id:'KB-0100', title:'Restarting a service on a shared server', category:'Servers', updated:'2026-11-25', audience:'Service Desk', practiceOnly:true, keywords:'service stopped · spooler stopped · restart service · server service · 7031 · 7034 · 7038 · monitoring alert · Services', summary:'A service on a shared server runs for everyone using that server, so restarting one is not the same as restarting something on a laptop. 1. Confirm the state before you touch anything: read the service on the server\'s Services screen, or run Get-Service -ComputerName <server> -Name <service>. 2. Read the evidence first. Open the server\'s System log and find the event that matches: 7031 or 7034 mean the service stopped unexpectedly, and 7038 means the account the service signs in as could not log on. Note the event ID and the time. 3. Check the change log for a change in the hours before it stopped, and name it in your ticket if there is one. 4. The Service Desk may start one named service once, on NS-PRINT01 (Print Spooler) or NS-APP01 (Purchasing Service), when the service simply stopped and no change is involved. Never stop, never restart in place, and never reboot a server. 5. Verify with the people affected, not just with the screen: ask someone to print or open the app. 6. Write the note: what you saw, the event ID and time, what you started, and how you confirmed it. 7. If the same service stops again within 24 hours, do not start it a second time. Escalate to Server & Identity with both events. 8. A 7038 is never a Tier 1 restart: the service account needs attention, so escalate it with the event.' },
  { id:'KB-0101', title:'Server disk space: what the Service Desk does and doesn\'t do', category:'Servers', updated:'2026-11-25', audience:'Service Desk', practiceOnly:true, keywords:'disk full · server disk · volume · 96% · free space · 2013 · file server full · running out of space', summary:'A file server filling up affects everyone who saves to it, and the data on it is not yours. 1. Confirm the numbers from the server\'s volume list, or Get-CimInstance Win32_LogicalDisk: size, free space, and how fast it is changing. 2. Work out how long it has at that rate, and put that in the ticket. 3. Find the largest recent growth on the file server screen\'s folder-size view. This is read-only: you are collecting a clue, not a cleanup plan. 4. Delete nothing and move nothing. Files on a server may be someone\'s only copy, a backup, or under a legal hold. 5. Escalate to Server & Identity with the numbers, the rate and the largest folder. A volume above 90% is at least P2. 6. Tell the Service Desk lead, so the desk isn\'t surprised by a wave of "can\'t save" tickets. 7. Any message to the team whose files are growing goes out only after Server & Identity agrees, and asks rather than blames.' },
  { id:'KB-0102', title:'When a device needs the same address every time (DHCP reservations)', category:'Networking', updated:'2026-11-25', audience:'Service Desk', practiceOnly:true, keywords:'reservation · DHCP reservation · printer changed address · device changed IP · time clock · scanner · fixed address · lease · exclusion', summary:'Most devices get a different address now and then, and that is fine. Printers, scanners, time clocks and anything another system connects to by address need the same one every time. 1. Confirm the address changed: open the scope on the DHCP screen and read the device\'s current lease, and compare it with the address the other system is configured with. 2. A reservation keeps one address for one device, by its hardware address. An exclusion is different: it stops addresses being handed out to anyone. 3. The Service Desk does not create reservations. Raise the catalog item Network device reservation with the device name, its hardware address, the address to reserve and the scope, and link it to the incident. 4. Give the user or the system owner the current address so they can keep working until the reservation is in place. 5. Verify after Server & Identity confirms: the device\'s lease shows the reserved address and the other system connects. 6. If a whole area has no addresses, this is not a reservation problem: read the scope\'s free count and escalate.' },
];

// Module 7 (key its-05): the servers, directory and change log of Lab 7.8 and
// Lab 7.9. Every server that older shifts show as faulty (NS-PRINT01, NS-APP01,
// NS-FILE01) is healthy here, and the Practice tickets that need a fault set it
// in their own console.servers. Lab 7.8 has one warning tile (the Guest Wi-Fi
// scope on NS-DHCP01); Lab 7.9 has none. NS-DC02 has no state. HD_SERVERS,
// HD_DNS_RECORDS, HD_DHCP_SCOPES and HD_GROUPS are not changed: every older
// shift's screens stay as they were. Times are shift-clock times.
function hdIts05BaselineServers(dhcpWarnings) {
  return {
    'NS-DC01': { status:'Online', service:'AD DS / DNS healthy',
      roles:[{ name:'AD DS', services:['NTDS'] }, { name:'DNS Server', services:['DNS'] }],
      services:[
        { name:'NTDS', displayName:'Active Directory Domain Services', status:'Running', startup:'Automatic', logOnAs:'Local System' },
        { name:'DNS', displayName:'DNS Server', status:'Running', startup:'Automatic', logOnAs:'Local System' },
        { name:'Kdc', displayName:'Kerberos Key Distribution Center', status:'Running', startup:'Automatic', logOnAs:'Local System' },
        { name:'Netlogon', displayName:'Netlogon', status:'Running', startup:'Automatic', logOnAs:'Local System' },
      ] },
    'NS-DHCP01': { status:'Online', service:'DHCP Server running', ...(dhcpWarnings ? { warnings:dhcpWarnings } : {}),
      roles:[{ name:'DHCP Server', services:['DHCPServer'] }],
      services:[
        { name:'DHCPServer', displayName:'DHCP Server', status:'Running', startup:'Automatic', logOnAs:'NT AUTHORITY\\NetworkService' },
        { name:'W32Time', displayName:'Windows Time', status:'Running', startup:'Automatic', logOnAs:'NT AUTHORITY\\LocalService' },
      ] },
    'NS-FILE01': { status:'Online', service:'SMB healthy',
      roles:[{ name:'File and Storage Services', services:['LanmanServer'] }],
      services:[
        { name:'LanmanServer', displayName:'Server', status:'Running', startup:'Automatic', logOnAs:'Local System' },
        { name:'W32Time', displayName:'Windows Time', status:'Running', startup:'Automatic', logOnAs:'NT AUTHORITY\\LocalService' },
      ],
      volumes:[
        { drive:'C:', label:'System', sizeGb:120, freeGb:78.4 },
        { drive:'D:', label:'Shared data', sizeGb:500, freeGb:212.6, growth:'+1.2 GB in 6 hours' },
      ],
      events:{ system:[
        { level:'Information', time:'Today 06:00', source:'Service Control Manager', id:'7036', message:'The Windows Update service entered the running state.' },
        { level:'Information', time:'Today 03:10', source:'Service Control Manager', id:'7036', message:'The Background Intelligent Transfer Service service entered the stopped state.' },
        { level:'Information', time:'Yesterday 23:30', source:'Service Control Manager', id:'7036', message:'The Windows Modules Installer service entered the stopped state.' },
      ] },
      shares:[
        { name:'Finance', path:'\\\\NS-FILE01\\Finance', status:'Healthy', share:[{ who:'Authenticated Users', access:'Change' }], ntfs:[{ who:'GG-Finance-Contributors', access:'Modify' }] },
        { name:'HR', path:'\\\\NS-FILE01\\HR', status:'Healthy', share:[{ who:'GG-HR-Users', access:'Change' }], ntfs:[{ who:'GG-HR-Readers', access:'Read' }, { who:'GG-HR-Contributors', access:'Modify' }] },
        { name:'Operations', path:'\\\\NS-FILE01\\Operations', status:'Healthy', share:[{ who:'GG-Operations-Users', access:'Change' }], ntfs:[{ who:'GG-Operations-Drive', access:'Modify' }] },
      ] },
    'NS-PRINT01': { status:'Online', service:'Print Spooler running',
      roles:[{ name:'Print Server', services:['Spooler'] }],
      services:[
        { name:'Spooler', displayName:'Print Spooler', status:'Running', startup:'Automatic', logOnAs:'Local System' },
        { name:'LanmanServer', displayName:'Server', status:'Running', startup:'Automatic', logOnAs:'Local System' },
      ] },
    'NS-APP01': { status:'Online', service:'Purchasing Service running',
      services:[
        { name:'Purchasing', displayName:'Purchasing Service', status:'Running', startup:'Automatic', logOnAs:'NORTHSTAR\\svc-purchasing' },
        { name:'W32Time', displayName:'Windows Time', status:'Running', startup:'Automatic', logOnAs:'NT AUTHORITY\\LocalService' },
      ] },
  };
}
// The read-only directory both sets share. Read-only is the default: no unlock,
// reset, group change or move is reachable. extraLeases are added to the
// Warehouse scope's address leases.
function hdIts05BaselineDirectory(extraLeases) {
  return {
    groups:{
      'GG-HR-Contributors':{ members:['u-1006', 'Owen Brooks', 'Lena Moss', 'Ben Carter'] },
      'GG-Operations-Users':{ scope:'Global', type:'Security', resource:'Operations staff · shared folder and application access' },
      'GG-Finance-Users':{ scope:'Global', type:'Security', resource:'Finance staff · shared folder and application access' },
      'GG-Sales-Users':{ scope:'Global', type:'Security', resource:'Sales staff · shared folder and application access' },
    },
    dns:[
      { name:'files', type:'AAAA', value:'fd00:20::30' },
      { name:'@', type:'MX', value:'[10] mail.northstar.example' },
      { name:'@', type:'TXT', value:'v=spf1 include:spf.northstar-mail.example -all' },
      { name:'timeclock-02', type:'A', value:'10.20.30.61' },
    ],
    dhcp:{ Warehouse:{ server:'NS-DHCP01',
      leases:[
        { name:'NS-WH-LABEL01', ip:'10.20.30.60', mac:'00:1B:44:3A:7C:10', leased:'Today 05:58' },
        { name:'NS-WH-SCAN01', ip:'10.20.30.101', mac:'00:1B:44:3A:81:21', leased:'Today 06:02' },
        { name:'NS-WH-SCAN02', ip:'10.20.30.102', mac:'00:1B:44:3A:81:33', leased:'Today 06:05' },
        { name:'NS-WH-SCAN03', ip:'10.20.30.103', mac:'00:1B:44:3A:82:07', leased:'Today 06:11' },
        { name:'NS-WH-CLOCK01', ip:'10.20.30.140', mac:'00:1B:44:5E:9A:18', leased:'Today 06:35' },
        ...(Array.isArray(extraLeases) ? extraLeases : []),
      ],
      reservations:[{ name:'NS-WH-LABEL01', ip:'10.20.30.60', mac:'00:1B:44:3A:7C:10' }],
      exclusions:[{ start:'10.20.30.50', end:'10.20.30.59' }] } },
  };
}
const HD_ITS05_LAB_SERVERS = hdIts05BaselineServers(['Guest Wi-Fi scope 95% used (12 free of 221)']);
const HD_ITS05_LAB_DIRECTORY = hdIts05BaselineDirectory();
// CHG-7801 is a change that worked: nothing this morning relates to it.
const HD_ITS05_LAB_CHANGES = [
  { number:'CHG-7801', when:'Yesterday 22:40', what:'Add DNS A record for timeclock-02', who:'J. Keller', state:'Completed', ci:'NS-DC01', details:'Added the A record timeclock-02 (10.20.30.61) for the new warehouse time clock. Completed with no errors. Nothing else on the server was touched.' },
  { number:'CHG-7794', when:'3 days ago 21:15', what:'Install monthly Windows updates on NS-APP01', who:'J. Keller', state:'Completed', ci:'NS-APP01', details:'Monthly updates installed and the server restarted out of hours. Purchasing Service checked after the restart.' },
  { number:'CHG-7788', when:'5 days ago 20:30', what:'Refresh the NS-DHCP01 scope backup job', who:'M. Osei', state:'Completed', ci:'NS-DHCP01', details:'The nightly scope backup now runs at 02:00. A test restore worked.' },
];
// Lab 7.9: the same healthy servers with no warning tile, the same directory
// plus the time clock's lease, and older completed changes only (none on a
// ticket's server in the last 24 hours).
const HD_ITS05_PRACTICE_SERVERS = hdIts05BaselineServers();
const HD_ITS05_PRACTICE_DIRECTORY = hdIts05BaselineDirectory([{ name:'NS-WH-CLOCK02', ip:'10.20.30.142', mac:'00:1B:44:5E:9A:42', leased:'Today 06:40' }]);
const HD_ITS05_PRACTICE_CHANGES = [
  { number:'CHG-7794', when:'3 days ago 21:15', what:'Install monthly Windows updates on NS-APP01', who:'J. Keller', state:'Completed', ci:'NS-APP01', details:'Monthly updates installed and the server restarted out of hours. Purchasing Service checked after the restart.' },
  { number:'CHG-7788', when:'5 days ago 20:30', what:'Refresh the NS-DHCP01 scope backup job', who:'M. Osei', state:'Completed', ci:'NS-DHCP01', details:'The nightly scope backup now runs at 02:00. A test restore worked.' },
  { number:'CHG-7779', when:'8 days ago 19:45', what:'Add 4 GB of memory to NS-DC02', who:'M. Osei', state:'Completed', ci:'NS-DC02', details:'Memory added out of hours. No change to roles or services.' },
];

// Module 8 (key its-06): KB-0065 and KB-0103 to KB-0107. They are practice-only,
// so a Prove shift never gets them, and they are never in HD_KB_ARTICLES: only
// Module 8's three sets carry them (kbArticles, ui/helpdesk.js hdKbArticles).
// KB-0024 stays in HD_KB_ARTICLES, unchanged: the sets find it there.
const HD_ITS06_KB_ARTICLES = [
  { id:'KB-0065', title:'MFA: verifying and re-registering', category:'Identity', updated:'2026-08-19', audience:'Service Desk', practiceOnly:true, keywords:'mfa · authenticator · new phone · reset mfa · approve sign-in', summary:'1) An MFA change is high risk: whoever registers a method can sign in as the user. 2) Verify strongly before any change: in person with a photo badge that matches the directory photo, or a callback to the directory number plus the employee ID plus the manager\'s confirmation. 3) Never act on a request from a personal email address or a number that isn\'t in the directory. Open a ticket under the user\'s real account and reply only to their work address. 4) Read the sign-in log first. "User did not respond to notification" means prompts reach the app but aren\'t seen: check the phone\'s notifications before resetting anything. 5) If the method is on a phone the user no longer has, open Entra admin center › Users › the user › Authentication methods › Require re-register multifactor authentication. Stay with the user while they set up Authenticator, and confirm a test sign-in. 6) A caller you can\'t verify, or one who pushes you to skip a step, is reported to Security Operations as KB-0024 step 7 says.' },
  { id:'KB-0103', title:'Repeat lockouts: finding the source', category:'Identity', updated:'2026-08-19', audience:'Service Desk', practiceOnly:true, keywords:'locked again · keeps locking · lockout · lockout source · 4740', summary:'KB-0024 step 5 sends a lockout that comes back to Tier 2. Before you do, read the source: 1) Verify the user (KB-0024). 2) Open Active Directory › the user › Lockout details. The last lockout source is the computer that sent the wrong passwords (the domain controller logs it as event 4740). 3) If the source is a computer the user signs in to and the cause is a saved password (Credential Manager, a mapped drive, a phone\'s mail app), fix it with the user: tell them what you\'ll remove, remove the saved entry, then unlock once and check it stays unlocked. 4) If the source is a server, a service or a scheduled task, or you can\'t find one, it\'s Tier 2: escalate to Desktop Support with the source and the times, and don\'t keep unlocking. 5) Never unlock before the source is fixed.' },
  { id:'KB-0104', title:'Password reset when self-service can\'t be used', category:'Identity', updated:'2026-08-19', audience:'Service Desk', practiceOnly:true, keywords:'password reset · forgot password · password expired · sspr · must change', summary:'KB-0024 step 3 still applies whenever self-service password reset (SSPR) works: send the user there. This article is the only exception. 1) Use it only when the user is verified (KB-0024) and Entra › the user › Authentication methods shows they are not registered for SSPR. 2) In Active Directory › the user › Reset password, tick User must change password at next logon. 3) The screen shows a one-time password once. Read it to the user on the verified call. Never type it into the ticket, a chat or an email. 4) Stay on the call while they sign in and choose their own. 5) Then help them register for SSPR so next time they can do it themselves. 6) Record that a reset was done under KB-0104 and that the user set their own password. Never record the password.' },
  { id:'KB-0105', title:'Work email on phones: Intune compliance', category:'Mobile devices', updated:'2026-08-19', audience:'Service Desk', practiceOnly:true, keywords:'phone mail · email on phone · not compliant · intune · company portal · mobile', summary:'Northstar\'s Conditional Access lets only compliant company phones get work mail and Teams. 1) Verify the user (KB-0024). 2) Check Service health for Exchange or Teams. 3) Open Intune admin center › Devices › the phone: if it says Not compliant, the reason is shown (OS below minimum, no PIN, encryption off). 4) The fix is on the phone: guide the user to fix the reason (install the update on Wi-Fi while charging, set a PIN), then Company Portal › Check status. Mail returns within a few minutes of Compliant. 5) Never remove a user from the policy, delete the device, or suggest a personal mail app. 6) A personal phone (BYOD) isn\'t in Intune: check the Outlook app\'s own protection prompt instead. 7) Escalate to Desktop Support if the phone is compliant and mail still doesn\'t arrive.' },
  { id:'KB-0106', title:'Movers: group changes and group-based licences', category:'Identity', updated:'2026-08-19', audience:'Service Desk', practiceOnly:true, keywords:'moved · transfer · new department · no license · license · group', summary:'1) Work from the HR transfer record; it lists the new role and has the data owners\' approval. 2) Read Member Of. Add the new role\'s groups and distribution lists; remove the old role\'s. 3) GG-M365-E3-License is not a department group. It gives the Microsoft 365 licence; a mover keeps it. If it was removed, re-add it: the licence returns within about 15 minutes. Don\'t assign E3 directly; licence policy is Messaging & Collaboration\'s. 4) The user signs out and back in; whoami /groups on their PC shows the new groups. 5) Check both directions: the new folder opens, the old one doesn\'t.' },
  { id:'KB-0107', title:'Shared mailboxes and distribution lists', category:'Messaging', updated:'2026-08-19', audience:'Service Desk', practiceOnly:true, keywords:'shared mailbox · support@ · send as · full access · distribution list · dl', summary:'1) A shared mailbox is one inbox several people use; it needs no licence. Read and manage (Full Access) lets someone open it; Send as lets their replies come from it. 2) A distribution list copies mail to its members; it gives no access to anything. 3) Changes need the mailbox or list owner\'s approval, through the "Shared mailbox access" request. 4) Changes can take up to an hour to show in Outlook. 5) Never give anyone another person\'s password to reach a mailbox.' },
];
// Categories for the Module 8 (key its-06) tickets; each ticket adds its own CI
// list. Placed here, above HD_COACHED_SETS, because the HD-2101 extension's
// console uses it.
const HD_ITS06_CATEGORIES = {
  Access:['Account lockout', 'Account – disabled', 'MFA', 'Group membership / licence', 'Password reset'],
  'Mobile device':['Email sync', 'Phone hardware'],
  Request:['Access', 'Hardware', 'Software'],
  Software:['Email (Outlook)', 'Browser'],
  Hardware:['Laptop', 'Printer'],
  Network:['Wi-Fi', 'VPN'],
  Security:['Suspicious request'],
};
// Module 8 (key its-06): the people, computers, servers, directory and tenant of
// Lab 8.7 and Lab 8.8. The users and computers are set-level only (a set's
// users and computers), never in HD_USERS or HD_COMPUTERS, so no older shift
// sees them. u-1035 to u-1037 are the Learn It card sort's snapshots and live
// here as directory records only. Every function below returns fresh objects,
// so no set shares or changes another's.
const HD_ITS06_USERS = [
  { id:'u-1035', employeeId:'E-64281', phone:'ext. 4401', name:'Kofi Mensah', username:'kmensah', email:'kofi.mensah@northstar.example', department:'Sales', title:'Account Executive', ou:'OU=Sales,OU=Users,DC=northstar,DC=example', enabled:false, locked:false, passwordAge:40, groups:[], manager:'Tara Singh', mfa:'Registered' },
  { id:'u-1036', employeeId:'E-64282', phone:'ext. 4402', name:'Ruth Adeyemi', username:'radeyemi', email:'ruth.adeyemi@northstar.example', department:'Operations', title:'Inventory Clerk', ou:'OU=Operations,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:91, groups:['GG-Operations-Users'], manager:'Caleb Wright', mfa:'Registered' },
  { id:'u-1037', employeeId:'E-64283', phone:'ext. 4403', name:'Dev Raman', username:'draman', email:'dev.raman@northstar.example', department:'Marketing', title:'Content Designer (contractor)', ou:'OU=Marketing,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:20, groups:['GG-Marketing-Users'], manager:'Owen Price', mfa:'Registered' },
  { id:'u-1038', employeeId:'E-64284', phone:'ext. 4404', name:'Alana Kealoha', username:'akealoha', email:'alana.kealoha@northstar.example', department:'Customer Service', title:'Customer Service Representative', ou:'OU=Customer Service,OU=Users,DC=northstar,DC=example', enabled:false, locked:false, passwordAge:92, groups:['GG-CustomerService-Users'], manager:'Celia Morales', mfa:'Registered' },
  { id:'u-1039', employeeId:'E-64285', phone:'ext. 4405', name:'Celia Morales', username:'cmorales', email:'celia.morales@northstar.example', department:'Customer Service', title:'Customer Service Manager', ou:'OU=Customer Service,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:25, groups:['GG-CustomerService-Users'], manager:'Nadia Flores', mfa:'Registered' },
];
const HD_ITS06_COMPUTERS = [
  { name:'NS-LT-0413', user:'Nina Patel', os:'Windows 11 Enterprise 24H2', ip:'10.20.20.213', ou:'OU=Finance,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'2 minutes ago', health:'Healthy' },
  { name:'NS-LT-0414', user:'Alana Kealoha', os:'Windows 11 Enterprise 24H2', ip:'10.20.60.214', ou:'OU=Customer Service,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'2 minutes ago', health:'Healthy' },
];
// NS-FILE01 as Module 7 has it, plus a Sales share, and GG-Finance-Users on the
// Finance share's NTFS list, so "Finance opens, Sales is denied" is true on
// Effective access for Nina once her groups change.
function hdIts06BaselineServers() {
  const servers = hdIts05BaselineServers();
  const file = servers['NS-FILE01'];
  file.shares = file.shares.map(share => share.name === 'Finance' ? { ...share, ntfs:[...share.ntfs, { who:'GG-Finance-Users', access:'Modify' }] } : share);
  file.shares.push({ name:'Sales', path:'\\\\NS-FILE01\\Sales', status:'Healthy', share:[{ who:'GG-Sales-Users', access:'Change' }], ntfs:[{ who:'GG-Sales-Users', access:'Modify' }] });
  return servers;
}
const HD_ITS06_SERVERS = hdIts06BaselineServers();
// Account status of the three card-sort people. No ticket works on them: they
// are directory records only.
function hdIts06CardSortAccounts() {
  return {
    'u-1035':{ enabled:false, locked:false, accountExpires:'Never', passwordExpired:false, passwordLastSet:'40 days ago', passwordAge:40, lastBadPassword:'None', sspr:'Registered', history:'Disabled by HR — leaver, last week' },
    'u-1036':{ enabled:true, locked:false, accountExpires:'Never', passwordExpired:true, passwordLastSet:'91 days ago', passwordAge:91, lastBadPassword:'None', sspr:'Registered' },
    'u-1037':{ enabled:true, locked:false, accountExpires:'In 9 days', passwordExpired:false, passwordLastSet:'20 days ago', passwordAge:20, lastBadPassword:'None', sspr:'Registered', sponsor:'Leah Brooks' },
  };
}
// The groups this module adds. Members are user ids. GG-M365-E3-License is the
// licence group: Nina Patel is not in it, because the clean-up took her out.
function hdIts06Groups() {
  return {
    'GG-M365-E3-License':{ scope:'Global', type:'Security', resource:'Microsoft 365 E3 license (group-based licensing)',
      // Kofi Mensah (u-1035) is a leaver: he lost his groups with his account.
      members:['u-1003', 'u-1005', 'u-1012', 'u-1013', 'u-1017', 'u-1018', 'u-1024', 'u-1036', 'u-1037', 'u-1038', 'u-1039'] },
    'DL-Sales-Team':{ scope:'Universal', type:'Distribution', resource:'Sales team mailing list', members:['u-1003', 'u-1018', 'u-1019', 'u-1024'] },
    'DL-Finance-Team':{ scope:'Universal', type:'Distribution', resource:'Finance team mailing list', members:['u-1005', 'u-1011', 'u-1030', 'u-1031'] },
  };
}
// Module 7's read-only directory, opened up for Module 8's account work (each
// ticket's accountActions still decides what can change), plus the accounts
// and groups above. accounts: the people the shift's tickets read.
function hdIts06Directory(accounts) {
  const base = hdIts05BaselineDirectory();
  return { ...base, readOnly:false, accounts:{ ...hdIts06CardSortAccounts(), ...accounts }, groups:{ ...base.groups, ...hdIts06Groups() } };
}
const HD_ITS06_LAB_DIRECTORY = hdIts06Directory({
  'u-1003':{ locked:true, accountExpires:'Never', passwordExpired:false, passwordLastSet:'Yesterday 16:10', passwordAge:1, lastBadPassword:'Today 13:02', sspr:'Registered',
    lockout:{ badPasswordCount:5, lockoutsToday:3, lastLockout:'Today 13:02', source:'NS-WS-0277', dc:'NS-DC01', credentialTarget:'NS-FILE01',
      events:[{ time:'Today 11:58', caller:'NS-WS-0277' }, { time:'Today 12:31', caller:'NS-WS-0277' }, { time:'Today 13:02', caller:'NS-WS-0277' }] } },
  'u-1013':{ locked:false, accountExpires:'Never', passwordExpired:false, passwordLastSet:'21 days ago', passwordAge:21, lastBadPassword:'None', sspr:'Registered' },
});
const HD_ITS06_PRACTICE_DIRECTORY = hdIts06Directory({
  'u-1013':{ locked:false, accountExpires:'Never', passwordExpired:false, passwordLastSet:'21 days ago', passwordAge:21, lastBadPassword:'None', sspr:'Registered' },
  'u-1018':{ locked:false, accountExpires:'Never', passwordExpired:false, passwordLastSet:'26 days ago', passwordAge:26, lastBadPassword:'None', sspr:'Registered' },
  'u-1019':{ locked:false, accountExpires:'Never', passwordExpired:false, passwordLastSet:'2 days ago', passwordAge:2, lastBadPassword:'None', sspr:'Registered',
    history:'Yesterday 16:40: removed from GG-CRM-Users and GG-M365-E3-License by jkeller (Sales groups clean-up)' },
  'u-1024':{ locked:false, accountExpires:'Never', passwordExpired:false, passwordLastSet:'14 days ago', passwordAge:14, lastBadPassword:'None', sspr:'Registered' },
  'u-1038':{ enabled:false, locked:false, accountExpires:'Never', passwordExpired:true, passwordLastSet:'92 days ago', passwordAge:92, lastBadPassword:'Today 13:04', sspr:'Not registered',
    history:'Disabled — leave of absence (HR-8894)' },
});
// The HD-2101 extension reads one account. It is read-only: Tier 1 changes nothing.
const HD_ITS06_EXT_DIRECTORY = { readOnly:true, accounts:{
  'u-1005':{ accountExpires:'Never', passwordExpired:false, passwordLastSet:'3 days ago', passwordAge:3, lastBadPassword:'Today 08:11', sspr:'Registered' },
} };
// The Microsoft 365, Entra and Intune tenant. Service health holds one Teams
// advisory in the lab only: nothing in it is about sign-in or Exchange.
function hdIts06LicenseGroup(formerMembers) {
  return { sku:'Microsoft 365 E3', apps:['Exchange Online', 'Microsoft Teams', 'SharePoint Online', 'OneDrive for Business', 'Microsoft 365 apps'], ...(formerMembers ? { formerMembers } : {}) };
}
function hdIts06Lists() {
  return {
    'DL-Sales-Team':{ address:'sales-team@northstar.example', owner:'Tara Singh' },
    'DL-Finance-Team':{ address:'finance-team@northstar.example', owner:'Ava Robinson' },
  };
}
function hdIts06Audit() {
  return [{ time:'6 days ago 10:12', actor:'Messaging & Collaboration', activity:'Updated the Conditional Access policy "Compliant company phones for work mail"', target:'Conditional Access' }];
}
const HD_ITS06_LAB_CLOUD = {
  m365:{
    licenseGroups:{ 'GG-M365-E3-License':hdIts06LicenseGroup() },
    sharedMailboxes:{ support:{ address:'support@northstar.example', owner:'Celia Morales', fullAccess:['u-1013', 'u-1017'], sendAs:[] } },
    distributionLists:hdIts06Lists(),
    serviceHealth:[{ id:'TM-ADV-0819', service:'Microsoft Teams', status:'Service degradation', title:'Teams meeting recordings delayed', description:'Some meeting recordings take longer than usual to appear. Meetings, chat and calls are not affected.', updated:'Today 11:20' }],
  },
  entra:{
    users:{
      'u-1013':{ methods:[{ method:'Microsoft Authenticator', device:'NS-PH-0002', registered:'Last year' }], sspr:'Registered', signIns:[
        { time:'Today 13:27', app:'Microsoft Teams', device:'Work laptop', location:'Head office', status:'Interrupted', failure:'MFA required — not completed' },
        { time:'Today 13:12', app:'Microsoft Teams', device:'Work laptop', location:'Head office', status:'Interrupted', failure:'MFA required — not completed' },
        { time:'Today 12:58', app:'Microsoft Teams', device:'Work laptop', location:'Head office', status:'Interrupted', failure:'MFA required — not completed' },
      ] },
    },
    audit:hdIts06Audit(),
  },
  intune:{ minOs:'17.5', devices:{ 'NS-PH-0002':{ user:'u-1013', ownership:'Corporate', model:'Northstar standard phone', os:'16.4', retired:true, lastCheckIn:'Yesterday 15:50' } } },
  phones:{
    'NS-PH-0001':{ label:'NS-PH-0001', user:'u-1013', company:true, os:'17.6', pin:true, encrypted:true,
      status:{ wifi:true, cellular:'5G', dataUsedGb:3.6, capGb:5 }, bluetooth:{ on:false, nearby:[{ name:'HS-200 Headset', pin:'0000' }] } },
  },
};
const HD_ITS06_PRACTICE_CLOUD = {
  m365:{
    licenseGroups:{ 'GG-M365-E3-License':hdIts06LicenseGroup(['u-1019']) },
    distributionLists:hdIts06Lists(),
    serviceHealth:[],
  },
  entra:{
    users:{
      'u-1024':{ methods:[{ method:'Microsoft Authenticator', device:'Priya\'s own phone', registered:'Eight months ago' }], sspr:'Registered', signIns:[
        { time:'Today 09:12', app:'Microsoft 365', device:'NS-LT-0291', location:'Orlando, US', status:'Failure', failure:'MFA: user did not respond to mobile app notification' },
        { time:'Today 09:03', app:'Microsoft Teams', device:'NS-LT-0291', location:'Orlando, US', status:'Failure', failure:'MFA: user did not respond to mobile app notification' },
        { time:'Yesterday 16:42', app:'Microsoft Teams', device:'NS-LT-0291', location:'Orlando, US', status:'Success', mfa:'Microsoft Authenticator' },
      ] },
      'u-1018':{ methods:[{ method:'Microsoft Authenticator', device:'NS-PH-0003', registered:'Last year' }], sspr:'Registered', signIns:[
        { time:'Today 07:41', app:'Microsoft Outlook', device:'NS-LT-0183', location:'Orlando, US', status:'Success', mfa:'Microsoft Authenticator' },
        { time:'Today 06:58', app:'Microsoft Teams', device:'NS-PH-0003', location:'Orlando, US', status:'Failure', failure:'Conditional Access: device not compliant' },
        { time:'Today 06:52', app:'Outlook Mobile', device:'NS-PH-0003', location:'Orlando, US', status:'Failure', failure:'Conditional Access: device not compliant' },
      ] },
      'u-1038':{ methods:[], sspr:'Not registered', signIns:[] },
      'u-1019':{ methods:[{ method:'Microsoft Authenticator', device:'Nina\'s own phone', registered:'Two months ago' }], sspr:'Registered', signIns:[] },
    },
    audit:hdIts06Audit(),
  },
  intune:{ minOs:'17.5', devices:{ 'NS-PH-0003':{ user:'u-1018', ownership:'Corporate', model:'Northstar standard phone', os:'17.4', compliance:'Not compliant', failingRule:'OS version below minimum', graceEnded:'Yesterday', lastCheckIn:'Today 06:40' } } },
  phones:{
    'NS-PH-0003':{ label:'NS-PH-0003', user:'u-1018', company:true, os:'17.4', update:{ version:'17.6' }, pin:true, encrypted:true,
      status:{ wifi:true, cellular:'5G' }, companyPortal:{ enrolled:true }, outlook:{ account:true } },
    'pnair-phone':{ label:'Priya\'s own phone', user:'u-1024', company:false, os:'17.6', status:{ wifi:true, cellular:'5G' }, notifications:{ authenticator:false }, authenticator:{ work:true } },
  },
};

// Module 8 (key its-06): the console of the HD-2101 extension. Only the
// 'its-06-extension' set uses it (ticketOverrides), so HD-2101's template and
// Module 1's shift stay as they are. The scenario's own identity card is the
// verification, so there is no verification here. The Tier 2 work is shown on
// an evidence card and never done.
const HD_ITS06_HD2101_CONSOLE = {
  matrix:{}, classify:{ categories:HD_ITS06_CATEGORIES, cis:['jbell', 'NS-LT-0117', 'NS-DC01', 'NS-FILE01'] },
  priorityCoach:{ impact:'2', urgency:'1', line:'A payroll analyst on a payroll day is a critical role (Impact 2), and nothing can be done until the account works (Urgency 1): P2. P3 is also accepted.' },
  kb:{ attach:true }, comments:true, handoff:{},
  evidence:[{ id:'task-scheduler-ns-lt-0117', title:'Tier 2\'s view: Task Scheduler on NS-LT-0117', rows:[
    { label:'Task', value:'FinanceReportSync' },
    { label:'Runs as', value:'NORTHSTAR\\jbell' },
    { label:'Repeats', value:'Every 2 minutes' },
    { label:'Stored password last changed', value:'90 days ago' },
    { label:'Last run', value:'08:11:18 · result 0x8007052E (the user name or password is incorrect)' },
  ] }],
  machines:{ 'NS-LT-0117':{ savedCredentials:[] } },
  resolutionCode:{ required:true },
  notes:{ parts:['reported', 'tried', 'result'], nextAction:true,
    jargon:['KB-0103', 'KB-0024', 'event 4740', '4740', 'Lockout details', 'Active Directory', 'domain controller', 'Task Scheduler', 'FinanceReportSync', 'Credential Manager', 'NS-LT-0117', 'jbell', 'Tier 2'],
    needs:[{ label:'Names the source computer (NS-LT-0117)', pattern:'NS-LT-0117' }, { label:'Names the scheduled task (FinanceReportSync)', pattern:'FinanceReportSync|scheduled task' }, { label:'Says Credential Manager has no saved entry', pattern:'Credential Manager|no saved' }, { label:'Says who has it next', pattern:'Desktop Support|Tier 2' }] },
  feedback:[
    { area:'Triage', checks:[{ triage:{ category:'Access', subcategory:'Account lockout', ci:'jbell' }, missing:'Set Category Access › Account lockout and CI jbell.' }, { any:[{ priority:'P2' }, { priority:'P3' }], missing:'Set Impact 2 (a payroll analyst on a payroll day is a critical role) and Urgency 1. That makes the ticket P2. P3 is also accepted.' }], good:'Access › Account lockout on jbell, with a priority of P2 or P3: a payroll analyst on a payroll day.', fix:'Set Category Access › Account lockout, CI jbell, Impact 2 and Urgency 1. The ticket is P2. P3 is also accepted.' },
    { area:'Investigation', checks:[
      { serverSeen:'ad-lockout:u-1005', missing:'Open Active Directory › Users › Jordan Bell and read Lockout details.' },
      { serverSeen:'lockout-4740:u-1005', missing:'In Lockout details, choose Show the Tier 2 view and read event 4740.' },
      { seen:'credential-manager', computer:'NS-LT-0117', missing:'Open Credential Manager on NS-LT-0117 and read the saved credentials. This time there are none.' },
      { evidence:'task-scheduler-ns-lt-0117', missing:'Open the evidence card for Task Scheduler on NS-LT-0117.' },
    ], good:'You read the lockout source, the domain controller’s event, the empty Credential Manager and Tier 2’s view of the scheduled task.', fix:'Read Jordan’s Lockout details, open the Tier 2 view, open Credential Manager on NS-LT-0117 and open the Task Scheduler evidence card.' },
    { area:'Diagnosis', checks:[{ kb:'KB-0103', missing:'Search the knowledge base for "lockout source" and open KB-0103.' }], good:'The source is a scheduled task on NS-LT-0117 that runs as jbell with a stored password that is 90 days old. Credential Manager has no saved entry, so this is not the cause in Part A. KB-0103 says a task is Tier 2 work.', fix:'Open KB-0103. A lockout from a server, a service or a scheduled task is Tier 2 work: the task’s saved password is not yours to change.' },
    { area:'Action', checks:[{ group:'Desktop Support (Tier 2)', missing:'Assign the ticket to Desktop Support (Tier 2). Do not keep unlocking the account: it locks again every 2 minutes.' }, { handoffNote:true, missing:'Write a handoff note with Reported, Tried, Result and Next action before you hand it on.' }], good:'You escalated to Desktop Support (Tier 2) with a complete handoff note. Unlock stays for Tier 2 to do after the fix.', fix:'Assign the ticket to Desktop Support (Tier 2) and write a Reported / Tried / Result / Next action note with the source, the task and the times.' },
    { area:'Documentation', checks:[{ attached:'KB-0103', missing:'Attach KB-0103 to the ticket.' }, { note:true, missing:'Write a Reported / Tried / Result / Next action note.' }, { comment:true, missing:'Write a customer note for Jordan in plain words, with no internal terms. Say who has it and when to expect an update.' }], good:'KB-0103 attached, a complete note and a plain-words customer note for Jordan.', fix:'Attach KB-0103, write a Reported / Tried / Result / Next action note, and write a plain-words customer note that says who has the ticket and when Jordan will hear back.' },
  ],
};

/* Practice scenario for HD-2101 (Module 1 Practice It). The evidence lives on
 * the tool screens, not on the ticket: the domain controller's 4740 events,
 * jbell's lockout details in Active Directory and NS-LT-0117's scheduled tasks
 * (read and changed through ui/helpdesk.js). Practice only: a Prove shift
 * never gets this state. Times are shift-clock times. */
const HD_PRACTICE_MACHINES = {
  // Hana Okafor's laptop (HD-2154): the Customer Service printer isn't added
  // yet; Settings › Printers & scanners › Add device adds it.
  'NS-LT-0188': { printers:['Microsoft Print to PDF'], pendingPolicyPrinters:[], localAdministrators:['NORTHSTAR\\Domain Admins','NS-LT-0188\\MNT-Support'], spooler:'Running' },
  'NS-LT-0117': {
    scheduledTasks: [
      { name:'FinanceReportSync', path:'\\Northstar\\Finance\\', runAs:'NORTHSTAR\\jbell', logonType:'Password (stored)', credentialChangedDaysAgo:90, credentialCurrent:false, trigger:'Daily at 07:00, repeats every 2 minutes', description:'Copies the morning finance report to \\\\NS-FILE01\\Finance\\Exports.', lastRun:'08:11:18', lastResult:'0x8007052E', state:'Ready' },
      { name:'Inventory Agent Check-in', path:'\\Northstar\\', runAs:'SYSTEM', logonType:'Service account', credentialChangedDaysAgo:null, credentialCurrent:true, trigger:'Every 4 hours', description:'Reports hardware inventory.', lastRun:'08:00:02', lastResult:'0x0', state:'Ready' },
      { name:'Endpoint Protection Scheduled Scan', path:'\\Northstar\\Security\\', runAs:'SYSTEM', logonType:'Service account', credentialChangedDaysAgo:null, credentialCurrent:true, trigger:'Daily at 12:30', description:'Quick scan.', lastRun:'Yesterday 12:30:00', lastResult:'0x0', state:'Ready' },
    ],
  },
};
const HD_PRACTICE_SCENARIOS = {
  'HD-2101': {
    userId:'u-1005', username:'jbell', computer:'NS-LT-0117', task:'FinanceReportSync', domainController:'NS-DC01',
    // The shift clock starts just after the latest lockout.
    clockStart:'08:12:00', runEveryMinutes:2,
    events:[
      { level:'Error', time:'07:49:06', source:'Security', id:'4740', computer:'NS-DC01', account:'jbell', caller:'NS-LT-0117', message:'Account jbell was locked out; caller computer NS-LT-0117.' },
      { level:'Information', time:'08:09:30', source:'Security', id:'4767', computer:'NS-DC01', account:'jbell', caller:'', message:'Account jbell was unlocked by NORTHSTAR\\rmorgan.' },
      { level:'Error', time:'08:11:18', source:'Security', id:'4740', computer:'NS-DC01', account:'jbell', caller:'NS-LT-0117', message:'Account jbell was locked out; caller computer NS-LT-0117.' },
    ],
    badPasswordCount:5, lockoutThreshold:5,
  },
};

function hdTicket(spec) {
  return {
    id:'', requester:'', department:'', category:'Incident', subcategory:'General',
    priority:'P3', businessImpact:'Single user', assignedTechnician:'Unassigned',
    sla:'2 business days', createdMinutesAgo:30, status:'New', notes:[],
    troubleshootingHistory:[], attachments:[], resolution:'', closureCode:'',
    symptoms:[], logs:[], systemState:[], plausibleCauses:[], correctPath:[],
    hiddenRootCause:'', expectedResolution:'', escalationCriteria:[], correlationKey:'',
    ...spec,
  };
}

// Module 9 (key its-04): KB-0093, KB-0097, KB-0108 and KB-0109. They are
// practice-only, so a Prove shift never gets them, and they are never in
// HD_KB_ARTICLES: only Module 9's two sets carry them (kbArticles,
// ui/helpdesk.js hdKbArticles). KB-0012 stays in HD_KB_ARTICLES, unchanged.
const HD_ITS04_KB_ARTICLES = [
  { id:'KB-0108', title:'The connectivity checklist', category:'Networking', updated:'2026-08-20', audience:'Service Desk', practiceOnly:true, keywords:'no internet · can\'t connect · network · slow · ipconfig · apipa · 169.254 · intranet · can\'t be reached', summary:'Work the questions in order, and write down what each one showed. 1) One person or many? Ask, and search the queue for the same place or service. Many: link the tickets to one parent and escalate the parent to Network Operations with the area, the start time and your evidence (KB-0063 for Wi-Fi). 2) A link? The light by the network port; Settings › Network & internet; for Wi-Fi, the network\'s Properties. No link: try a known-good cable and the next jack. A dead jack is Network Operations\': message them with the jack number. 3) A valid address? ipconfig /all, every adapter. 169.254.x.x: ipconfig /release then /renew; if renew can\'t reach a DHCP server, go back to step 2. An address from another network with DHCP Enabled: No: write down every value, tell the user, set it back to Automatic (DHCP), then renew. 4) Reach the gateway and beyond? ping the gateway, a company server, then tracert a public site. 5) Names? nslookup the name, and compare with ping. Different addresses: ipconfig /flushdns. "Non-existent domain": check which DNS server you\'re asking. 6) The service? Test-NetConnection <host> -Port <n>. 7) Before you change any setting on a user\'s PC, write down what it is now and tell them. 8) Never restart a switch, router, access point or server, and never change DHCP or DNS on a server: that\'s Network Operations\' and Server & Identity\'s.' },
  { id:'KB-0093', title:'Personal phones and Northstar Wi-Fi', category:'Mobile devices', updated:'2026-08-20', audience:'Service Desk', practiceOnly:true, keywords:'phone wifi · iphone · android · personal phone · byod · certificate · northstar-corp · guest wifi', summary:'1) Northstar-Corp is for company laptops and company phones only. It checks a certificate that Intune installs, so there is no password to give anyone, and a personal phone can\'t join it. 2) Personal phones use Northstar-Guest: the day\'s passphrase is on the reception screen. It reaches the internet only. 3) For work mail and chat on a personal phone, install Outlook and Teams from the phone\'s app store and sign in with the work account; app protection asks for a work PIN (KB-0105 covers company phones). 4) Never share a certificate, a network key or anyone\'s sign-in, and never enrol a personal phone in Intune to get it onto Northstar-Corp. 5) Check that mail arrives and Teams opens before you close the ticket.' },
  { id:'KB-0097', title:'Joining a computer to the domain', category:'Windows', updated:'2026-08-20', audience:'Service Desk', practiceOnly:true, keywords:'join · domain join · new laptop · new starter · could not be contacted · provisioning · add to domain', summary:'Tier 1 may join a company computer to northstar.example for an approved request or a Desktop Support handoff. 1) Put the computer on the corporate network (a wired port, or Northstar-Corp). ipconfig /all must show DNS 10.20.0.10, and nslookup northstar.example must return the domain controllers. 2) Settings › System › About › Domain or workgroup › Change › Domain northstar.example. 3) Choose Use the provisioning account. The Service Desk vault signs in as NORTHSTAR\\svc-provision; never type a password, and never use your own account or the user\'s. 4) Choose the user\'s department OU under Workstations (OU=<Department>,OU=Workstations), never the default Computers container. 5) Restart, then gpupdate /force, and check the computer object in Active Directory › Computers. 6) "Could not be contacted": it\'s DNS; go back to step 1. "Access is denied" or "maximum number of computer accounts": the wrong account; go back to step 3. "The account already exists": stop and send it to Desktop Support.' },
  { id:'KB-0109', title:'VPN: working from outside the office', category:'Networking', updated:'2026-08-20', audience:'Service Desk', practiceOnly:true, keywords:'vpn · working from home · remote · can\'t find · intranet from home · file share from home · sales drive', summary:'1) Company names, file shares and the intranet work only inside Northstar\'s network. From home, a hotel or a café, connect Northstar VPN Client first. 2) Open Northstar VPN Client › Connect. It uses the company sign-in already on the laptop; approve the sign-in on the phone if asked. 3) Connected: ipconfig /all shows the Northstar VPN adapter with a 10.20.250.x address and DNS 10.20.0.10. Only company traffic goes through it, so the home internet still works as before. 4) Check: nslookup intranet.northstar.example returns 10.20.0.50, and Test-NetConnection files.northstar.example -Port 445 succeeds. 5) If Connect fails with a sign-in error, it\'s an account problem (KB-0024); if it fails with a gateway or certificate error, escalate to Network Operations with the exact message. 6) Disconnect when work is done.' },
];
// Categories for the Module 9 (key its-04) tickets; each ticket adds its own CI list.
const HD_ITS04_CATEGORIES = {
  Network:['Wired connectivity', 'Website or intranet access', 'Wireless', 'Internet connectivity', 'Wireless – mobile', 'VPN / remote access'],
  Hardware:['New device setup', 'Laptop'],
  Request:['Hardware', 'Software', 'Access'],
  Access:['Account lockout', 'MFA'],
};
// Module 9 (key its-04): the people, computers, servers, directory, changes and
// phone of Lab 9.8 and Lab 9.9. The users and computers are set-level only
// (a set's users and computers), never in HD_USERS or HD_COMPUTERS, so no older
// shift sees them. NS-WS-0318 (Hannah Cole) and NS-WS-0233 (Leah Brooks) are
// reused from HD_COMPUTERS. NS-LT-0416 and NS-LT-0418 have no OU and a trust of
// "Not joined" until the student joins them. Every function below returns fresh
// objects, so no set shares or changes another's. Every adapter takes its
// address from DHCP: no adapter here has a typed address.
const HD_ITS04_USERS = [
  { id:'u-1040', employeeId:'E-71040', phone:'ext. 4561', name:'Jonah Pryce', username:'jpryce', email:'jonah.pryce@northstar.example', department:'Operations', title:'Purchasing Assistant', ou:'OU=Operations,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:0, groups:['GG-Operations-Users'], manager:'Caleb Wright', mfa:'Registered' },
  { id:'u-1041', employeeId:'E-71041', phone:'ext. 4562', name:'Farah Qureshi', username:'fqureshi', email:'farah.qureshi@northstar.example', department:'Marketing', title:'Marketing Analyst', ou:'OU=Marketing,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:19, groups:['GG-Marketing-Users'], manager:'Rosa Delgado', mfa:'Registered' },
  { id:'u-1042', employeeId:'E-71042', phone:'ext. 4563', name:'Kenji Watanabe', username:'kwatanabe', email:'kenji.watanabe@northstar.example', department:'Logistics', title:'Logistics Planner', ou:'OU=Logistics,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:0, groups:['GG-Logistics-Users'], manager:'Monica Hall', mfa:'Registered' },
  { id:'u-1043', employeeId:'E-71043', phone:'ext. 4564', name:'Bianca Ferreira', username:'bferreira', email:'bianca.ferreira@northstar.example', department:'Customer Service', title:'Customer Service Team Lead', ou:'OU=Customer Service,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:27, groups:['GG-CustomerService-Users'], manager:'Nadia Flores', mfa:'Registered' },
  { id:'u-1044', employeeId:'E-71044', phone:'ext. 4565', name:'Rosa Delgado', username:'rdelgado', email:'rosa.delgado@northstar.example', department:'Marketing', title:'Marketing Manager', ou:'OU=Marketing,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:33, groups:['GG-Marketing-Users'], manager:'Evelyn Reed', mfa:'Registered' },
  { id:'u-1045', employeeId:'E-71045', phone:'ext. 4566', name:'Ethan Clarke', username:'eclarke', email:'ethan.clarke@northstar.example', department:'Marketing', title:'Marketing Coordinator', ou:'OU=Marketing,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:0, groups:['GG-Marketing-Users'], manager:'Rosa Delgado', mfa:'Registered' },
  { id:'u-1046', employeeId:'E-71046', phone:'ext. 4567', name:'Zoe Lin', username:'zlin', email:'zlin@northstar.example', department:'Sales', title:'Account Executive', ou:'OU=Sales,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:22, groups:['GG-Sales-Users', 'GG-CRM-Users'], manager:'Tara Singh', mfa:'Registered' },
  { id:'u-1047', employeeId:'E-71047', phone:'ext. 4568 · works from home Tuesdays and Thursdays', name:'Gabriel Moss', username:'gmoss', email:'gabriel.moss@northstar.example', department:'Sales', title:'Inside Sales Representative', ou:'OU=Sales,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:16, groups:['GG-Sales-Users', 'GG-CRM-Users'], manager:'Tara Singh', mfa:'Registered' },
];
const HD_ITS04_COMPUTERS = [
  { name:'NS-WS-0319', user:'Jonah Pryce', os:'Windows 11 Enterprise 24H2', ip:'10.20.10.141', ou:'OU=Operations,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'2 minutes ago', health:'Healthy' },
  { name:'NS-LT-0415', user:'Farah Qureshi', os:'Windows 11 Enterprise 24H2', ip:'10.20.10.177', ou:'OU=Marketing,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'1 minute ago', health:'Healthy' },
  { name:'NS-LT-0416', user:'Kenji Watanabe', os:'Windows 11 Enterprise 24H2', ip:'10.20.10.203', ou:'', trust:'Not joined', bitlocker:'Protected', lastSeen:'Now', health:'New build' },
  { name:'NS-LT-0417', user:'Bianca Ferreira', os:'Windows 11 Enterprise 24H2', ip:'10.20.10.179', ou:'OU=Customer Service,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'1 minute ago', health:'Healthy' },
  { name:'NS-LT-0418', user:'Ethan Clarke', os:'Windows 11 Enterprise 24H2', ip:'10.20.90.61', ou:'', trust:'Not joined', bitlocker:'Protected', lastSeen:'Now', health:'New build' },
  { name:'NS-LT-0419', user:'Gabriel Moss', os:'Windows 11 Enterprise 24H2', ip:'10.20.40.219', ou:'OU=Sales,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'Yesterday 17:40', health:'Healthy' },
];
// What DHCP gives a Northstar PC on the corporate network, and the settings a
// PC holds once it has that lease (always DHCP).
function hdIts04Lease(address, gateway) {
  return { address, mask:'255.255.255.0', gateway:gateway || '10.20.10.1', dnsServers:['10.20.0.10', '10.20.0.11'], dhcpServer:'10.20.0.20', leaseDays:8 };
}
function hdIts04Ip(address, gateway) {
  return { dhcp:true, ...hdIts04Lease(address, gateway), obtained:'2026-08-20T07:00:00Z', expires:'2026-08-28T07:00:00Z' };
}
// Module 7's healthy servers and directory, plus the intranet's DNS record
// (10.20.0.50 after CHG-7802). Only Module 9's two sets carry the record.
function hdIts04Directory() {
  const base = hdIts05BaselineDirectory();
  return { ...base, dns:[...base.dns, { name:'intranet', type:'A', value:'10.20.0.50', ttl:'3600' }] };
}
// CHG-7802 is the change that lines up with Part B. CHG-7801 and CHG-7794 are
// older completed changes that don't.
function hdIts04LabChanges() {
  return [
    { number:'CHG-7802', when:'Today 08:30', what:'Move the intranet to NS-APP01; DNS A record intranet → 10.20.0.50 (was 10.20.0.45)', who:'J. Keller', state:'Completed', ci:'NS-APP01', details:'The intranet site now runs on NS-APP01. The DNS A record for intranet was changed from 10.20.0.45 to 10.20.0.50 (TTL 3600). Completed with no errors.' },
    ...HD_ITS05_LAB_CHANGES.filter(change => ['CHG-7801', 'CHG-7794'].includes(change.number)).map(change => ({ ...change })),
  ];
}
const HD_ITS04_LAB_SERVERS = hdIts05BaselineServers();
const HD_ITS04_LAB_DIRECTORY = hdIts04Directory();
const HD_ITS04_LAB_CHANGES = hdIts04LabChanges();
const HD_ITS04_PRACTICE_SERVERS = hdIts05BaselineServers();
const HD_ITS04_PRACTICE_DIRECTORY = hdIts04Directory();
// Ticket 9-D's phone: Zoe Lin's own phone. It is not in Intune, and its Wi-Fi is
// on but joined to nothing.
function hdIts04PracticeCloud() {
  return {
    intune:{ minOs:'17.5', devices:{} },
    phones:{
      'zlin-phone':{ label:'Zoe’s own phone', user:'u-1046', company:false, os:'17.6', status:{ wifi:true, cellular:'5G' },
        wifiNetworks:[{ ssid:'Northstar-Corp', security:'WPA3-Enterprise' }, { ssid:'Northstar-Guest', security:'WPA2-Personal' }] },
    },
  };
}
const HD_ITS04_PRACTICE_CLOUD = hdIts04PracticeCloud();

// Module 10 (key its-08): KB-0095, KB-0110 and KB-0111. They are practice-only,
// so a Prove shift never gets them, and they are never in HD_KB_ARTICLES: only
// Module 10's two sets carry them (kbArticles, ui/helpdesk.js hdKbArticles).
// KB-0095 is for Desktop Support: Tier 1 collects the evidence and hands on.
const HD_ITS08_KB_ARTICLES = [
  { id:'KB-0095', title:'The trust relationship between this workstation and the primary domain failed', category:'Windows', updated:'2026-08-24', audience:'Desktop Support', practiceOnly:true, keywords:'trust relationship · primary domain failed · domain trust · secure channel · can\'t sign in domain', summary:'What it means: the computer\'s machine account password no longer matches the one the domain holds. It happens most often after a PC is restored from an image or snapshot older than the machine\'s last password change (every 30 days). Desktop Support: sign in with the Desktop Support local account, run Test-ComputerSecureChannel -Repair -Credential <Desktop Support account>, restart, then confirm domain sign-in and gpresult /r. Rejoin only if the repair fails. Tier 1 (Service Desk): 1) Verify the caller. 2) Copy the exact error. 3) Check scope: one PC or many (many: P2 to Server & Identity). 4) Rule out the network (ping the domain controller, nslookup northstar.example) and the clock (w32tm /query /status). 5) Test-ComputerSecureChannel (False confirms it). 6) Check the computer object in Active Directory › Computers: missing or disabled goes to Server & Identity instead. 7) Escalate to Desktop Support with the evidence and any restore or work order; offer a hot desk. Tier 1 never runs -Repair, Remove-Computer or a rejoin.' },
  { id:'KB-0110', title:'Remote support sessions: consent, privacy and the session log', category:'Remote support', updated:'2026-08-24', audience:'Service Desk', practiceOnly:true, keywords:'remote · remote in · quick assist · remote support · connect to · screen · session', summary:'1) Verify the caller first (KB-0024). 2) Pick the tool: Quick Assist when the user is signed in (they press Win + Ctrl + Q and type your code; it expires in 10 minutes); Remote Support for any company PC whose agent is online, including at the sign-in screen. 3) Ask, every time: "May I connect to your computer? You\'ll see everything I do." A ticket is not consent. 4) Attended only for people\'s PCs. "Connect without asking" (unattended) is for servers, kiosks and room PCs, with the owner\'s approval. 5) Privacy: ask them to close anything personal; open only what the problem needs; never open their files or mail. 6) Narrate each step in plain words. 7) Never ask for or type a password in a session; at a sign-in screen the user signs in themselves. 8) Close cleanly: confirm the fix with them, tell them you\'re disconnecting, End session, and write the start and end times in the work note. 9) A session the user didn\'t ask for, or a prompt they didn\'t expect, is a security incident: stop and follow KB-0024\'s reporting step.' },
  { id:'KB-0111', title:'Room displays and projectors: Tier 1 checks', category:'Hardware', updated:'2026-08-24', audience:'Service Desk', practiceOnly:true, keywords:'projector · boardroom · meeting room · no signal · fuzzy · cut off · screen sharing room · hdmi', summary:'1) No picture: the projector\'s Input or Source button (the table cable is labelled on the remote); then Win + P › Duplicate. 2) Picture fuzzy or edges cut off: Settings › Display › choose the projector\'s (Recommended) resolution (Northstar\'s room projectors are 1920 × 1080). 3) No sound in the room: Settings › System › Sound › Output › the room\'s HDMI output. 4) Cable: the spare HDMI and USB-C adapter are in the table drawer; not every USB-C port carries video. 5) Dim, flickering, lamp warning, filter warning or the projector switches itself off: the AV team (Facilities); move the meeting to Conference Room B\'s display if it\'s urgent. 6) Never open a projector or touch its lamp.' },
];
// Categories for the Module 10 (key its-08) tickets; each ticket adds its own CI list.
const HD_ITS08_CATEGORIES = {
  Hardware:['Desktop', 'Laptop', 'Monitor', 'Projector / room display', 'Audio / headset'],
  Software:['Email (Outlook)', 'Windows sign-in', 'Windows search', 'Browser'],
  Network:['Wi-Fi', 'Wired port'],
  Request:['Hardware', 'Software', 'Access'],
  Access:['Password reset', 'Account unlock'],
};
// Module 10 (key its-08): the people and computers of Lab 10.6 and Lab 10.7.
// Set-level only (a set's users and computers), never in HD_USERS or
// HD_COMPUTERS, so no older shift sees them. NS-LT-0131 (Sofia Martin) is the
// shared row in HD_COMPUTERS; it is not repeated here. Every computer's clock
// is correct, and every one is joined and healthy.
const HD_ITS08_USERS = [
  { id:'u-1112', employeeId:'E-71112', phone:'ext. 4910', name:'Dana Whitfield', username:'dwhitfield', email:'dana.whitfield@northstar.example', department:'Executive Office', title:'Chief Operating Officer', ou:'OU=Executive Office,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:14, groups:['GG-Executive-Users'], manager:'Evelyn Reed', mfa:'Registered' },
  { id:'u-1100', employeeId:'E-71100', phone:'ext. 4911', name:'Marisol Vega', username:'mvega', email:'marisol.vega@northstar.example', department:'Finance', title:'Accounts Payable Specialist', ou:'OU=Finance,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:22, groups:['GG-Finance-Users'], manager:'Ava Robinson', mfa:'Registered' },
  { id:'u-1101', employeeId:'E-71101', phone:'ext. 4912 · mobile 555-0143', name:'Naomi Fischer', username:'nfischer', email:'naomi.fischer@northstar.example', department:'Executive Office', title:'Executive Assistant to the COO', ou:'OU=Executive Office,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:9, groups:['GG-Executive-Users'], manager:'Dana Whitfield', mfa:'Registered' },
  { id:'u-1102', employeeId:'E-71102', phone:'ext. 4913', name:'Victor Hale', username:'vhale', email:'victor.hale@northstar.example', department:'Operations', title:'Warehouse Coordinator', ou:'OU=Operations,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:31, groups:['GG-Operations-Users'], manager:'Caleb Wright', mfa:'Registered' },
];
const HD_ITS08_COMPUTERS = [
  { name:'NS-LT-0420', user:'Dana Whitfield', os:'Windows 11 Enterprise 24H2', ip:'10.20.10.221', ou:'OU=Executive Office,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'1 minute ago', health:'Healthy' },
  { name:'NS-LT-0421', user:'Marisol Vega', os:'Windows 11 Enterprise 24H2', ip:'10.20.10.222', ou:'OU=Finance,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'1 minute ago', health:'Healthy' },
  { name:'NS-LT-0422', user:'Naomi Fischer', os:'Windows 11 Enterprise 24H2', ip:'10.20.10.223', ou:'OU=Executive Office,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'1 minute ago', health:'Healthy' },
  { name:'NS-WS-0320', user:'Victor Hale', os:'Windows 11 Enterprise 24H2', ip:'10.20.10.224', ou:'OU=Operations,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'Friday 17:42', health:'Healthy' },
];
const HD_ITS08_LAB_SERVERS = hdIts05BaselineServers();
const HD_ITS08_LAB_DIRECTORY = hdIts05BaselineDirectory();
const HD_ITS08_PRACTICE_SERVERS = hdIts05BaselineServers();
const HD_ITS08_PRACTICE_DIRECTORY = hdIts05BaselineDirectory();

// Module 11 (key its-09): KB-0099 and KB-0112. They are practice-only, so a
// Prove shift never gets them, and they are never in HD_KB_ARTICLES: only
// Module 11's two sets carry them (kbArticles, ui/helpdesk.js hdKbArticles).
// KB-0050 stays in HD_KB_ARTICLES with its full text.
const HD_ITS09_KB_ARTICLES = [
  { id:'KB-0099', title:'Lost or stolen device', category:'Security', updated:'2026-08-27', audience:'Service Desk', practiceOnly:true, keywords:'lost · stolen · phone · laptop · tablet · lock · wipe · Intune · theft', summary:'1. Verify the person. If you can call them back on their directory number, do. If the lost device is their phone, check their employee ID against the directory and get their manager\'s confirmation in Teams. A lock needs only this check, because it protects the company and can be undone. 2. Lock it: Intune › Devices › the device › Lock. Note the Last check-in: the lock takes effect at the next one. 3. Don\'t wipe it. A wipe can\'t be undone. The SOC decides, with the user\'s manager. The Wipe button says so. 4. Read the user\'s Entra sign-in log from the time of the loss. Note any sign-in after it (time, app, IP, location). 5. Assign to Security Operations (SOC), P2 for a company phone or laptop, with the KB-0050 fields, and call them. 6. Tell the user the lock is sent and the phone locks the next time it connects, what the sign-in log shows, that the SOC will decide the rest, and how to get a replacement (a hardware request their manager approves). 7. A personal phone with work apps (BYOD, KB-0093): there\'s nothing to lock in Intune. Report it to the SOC the same way; they can remove the work data from the apps.' },
  { id:'KB-0112', title:'Suspicious email: check, report, don\'t delete', category:'Security', updated:'2026-08-27', audience:'All Support', practiceOnly:true, keywords:'phishing · suspicious email · spoof · fake · link · attachment · report phishing · headers · SPF · DMARC', summary:'1. Ask first: did they click, reply, open an attachment, or type anything? If they typed a password or approved a prompt, stop here and use KB-0050 as a P2 now. 2. Look, don\'t touch. Open the message in the mail inspector only, from your everyday account. Check From (the address, not the name), Reply-To, Return-Path, and Authentication-Results (spf, dkim, dmarc: a fail means it didn\'t come from where it claims). Preview links; never click one. 3. Report, don\'t delete. The user presses Report phishing in Outlook. The message stays as evidence. Nobody forwards it. 4. Scope it: a message trace on the sender or subject shows who else got it. 5. Check for a click you weren\'t told about: the user\'s sign-in log and mailbox audit. Anything they didn\'t do turns this into KB-0050 at P2. 6. Assign to Security Operations (SOC) with the KB-0050 fields. Many recipients and nobody clicked: P2. One recipient, nobody clicked: P3. 7. Tell the user thank you, that IT never asks for a password by email, and what happens next.' },
];
// Categories for the Module 11 (key its-09) tickets; each ticket adds its own CI list.
const HD_ITS09_CATEGORIES = {
  Security:['Phishing (reported)', 'Credential compromise (phishing)', 'Lost or stolen device', 'Suspicious device', 'Unauthorized remote access'],
  Software:['Email (Exchange Online)'],
  Network:['VPN'],
};
// Module 11 (key its-09): the people and computers of Lab 11.8 and Lab 11.9.
// Set-level only (a set's users and computers), never in HD_USERS or
// HD_COMPUTERS, so no older shift sees them. Celia Morales, Alana Kealoha
// (enabled here: she is back from leave), Bianca Ferreira and Zoe Lin are
// copies of the Module 8 and Module 9 records. Grace Kim's laptop is named
// nowhere in Module 11 (a test keeps its name out of committed files). Andre Osei's company phone NS-PH-0004 lives in
// Intune only (the ticket's cloud block), as the phones of Module 8 do.
const HD_ITS09_USERS = [
  { id:'u-1103', employeeId:'E-71103', phone:'ext. 4914', name:'Sara Ito', username:'sito', email:'sara.ito@northstar.example', department:'Finance', title:'Payroll Accountant', ou:'OU=Finance,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:18, groups:['GG-Finance-Users'], manager:'Ava Robinson', mfa:'Registered' },
  { id:'u-1104', employeeId:'E-71104', phone:'ext. 4915', name:'Ben Ortiz', username:'bortiz', email:'ben.ortiz@northstar.example', department:'Facilities', title:'Facilities Coordinator', ou:'OU=Facilities,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:27, groups:['GG-Operations-Users'], manager:'Caleb Wright', mfa:'Registered' },
  { id:'u-1105', employeeId:'E-71105', phone:'ext. 4916', name:'Harold Jenkins', username:'hjenkins', email:'harold.jenkins@northstar.example', department:'Finance', title:'Accounts Receivable Clerk', ou:'OU=Finance,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:35, groups:['GG-Finance-Users'], manager:'Ava Robinson', mfa:'Registered' },
  { id:'u-1106', employeeId:'E-71106', phone:'ext. 4917', name:'Mateo Silva', username:'msilva', email:'mateo.silva@northstar.example', department:'Finance', title:'Accounts Payable Clerk', ou:'OU=Finance,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:12, groups:['GG-Finance-Users'], manager:'Ava Robinson', mfa:'Registered' },
  { id:'u-1107', employeeId:'E-71107', phone:'ext. 4918', name:'Nadia Hussain', username:'nhussain', email:'nadia.hussain@northstar.example', department:'Finance', title:'Payroll Specialist', ou:'OU=Finance,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:21, groups:['GG-Finance-Users'], manager:'Ava Robinson', mfa:'Registered' },
  { id:'u-1108', employeeId:'E-71108', phone:'ext. 4919 · mobile 555-0148', name:'Andre Osei', username:'aosei', email:'andre.osei@northstar.example', department:'Sales', title:'Account Executive', ou:'OU=Sales,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:24, groups:['GG-Sales-Users', 'GG-CRM-Users'], manager:'Omar Haddad', mfa:'Registered' },
  { id:'u-1113', employeeId:'E-71113', phone:'ext. 4920', name:'Marta Kowalski', username:'mkowalski', email:'marta.kowalski@northstar.example', department:'Claims', title:'Claims Processor', ou:'OU=Claims,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:29, groups:['GG-Claims-Users'], manager:'Caleb Wright', mfa:'Registered' },
  { id:'u-1114', employeeId:'E-71114', phone:'ext. 4921 · works from home', name:'Kai Ross', username:'kross', email:'kai.ross@northstar.example', department:'Sales', title:'Inside Sales Representative', ou:'OU=Sales,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:15, groups:['GG-Sales-Users', 'GG-CRM-Users'], manager:'Tara Singh', mfa:'Registered' },
  { id:'u-1039', employeeId:'E-64285', phone:'ext. 4405', name:'Celia Morales', username:'cmorales', email:'celia.morales@northstar.example', department:'Customer Service', title:'Customer Service Manager', ou:'OU=Customer Service,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:25, groups:['GG-CustomerService-Users'], manager:'Nadia Flores', mfa:'Registered' },
  { id:'u-1038', employeeId:'E-64284', phone:'ext. 4404', name:'Alana Kealoha', username:'akealoha', email:'alana.kealoha@northstar.example', department:'Customer Service', title:'Customer Service Representative', ou:'OU=Customer Service,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:92, groups:['GG-CustomerService-Users'], manager:'Celia Morales', mfa:'Registered' },
  { id:'u-1043', employeeId:'E-71043', phone:'ext. 4564', name:'Bianca Ferreira', username:'bferreira', email:'bianca.ferreira@northstar.example', department:'Customer Service', title:'Customer Service Team Lead', ou:'OU=Customer Service,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:27, groups:['GG-CustomerService-Users'], manager:'Nadia Flores', mfa:'Registered' },
  { id:'u-1046', employeeId:'E-71046', phone:'ext. 4567', name:'Zoe Lin', username:'zlin', email:'zlin@northstar.example', department:'Sales', title:'Account Executive', ou:'OU=Sales,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:22, groups:['GG-Sales-Users', 'GG-CRM-Users'], manager:'Tara Singh', mfa:'Registered' },
];
// NS-WS-0458 is Riley Morgan's own Service Desk workstation (Lab 11.8 Part A runs
// whoami /groups there). NS-WS-0457 is Celia Morales's desk PC on floor 4.
const HD_ITS09_COMPUTERS = [
  { name:'NS-WS-0456', user:'Harold Jenkins', os:'Windows 11 Enterprise 24H2', ip:'10.20.20.232', ou:'OU=Finance,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'1 minute ago', health:'Healthy' },
  { name:'NS-WS-0457', user:'Celia Morales', os:'Windows 11 Enterprise 24H2', ip:'10.20.60.230', ou:'OU=Customer Service,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'Thu 09:31', health:'Healthy' },
  { name:'NS-WS-0458', user:'Riley Morgan', os:'Windows 11 Enterprise 24H2', ip:'10.20.10.231', ou:'OU=IT,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'1 minute ago', health:'Healthy' },
  { name:'NS-LT-0461', user:'Sara Ito', os:'Windows 11 Enterprise 24H2', ip:'10.20.20.231', ou:'OU=Finance,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'1 minute ago', health:'Healthy' },
];
const HD_ITS09_LAB_SERVERS = hdIts05BaselineServers();
const HD_ITS09_LAB_DIRECTORY = hdIts05BaselineDirectory();

// Module 11 (key its-09): the servers, directory and change log of Lab 11.9.
// Set-level only, so no older shift sees them. The company zone has no MX
// record (the baseline directory's only one is left out), and CHG-7803 is last
// night's DNS clean-up. Sara Ito's account is read by ticket 11-B. Nothing here
// can be changed by Tier 1: the directory stays read-only. Times are
// shift-clock times.
const HD_ITS09_PRACTICE_SERVERS = hdIts05BaselineServers();
function hdIts09PracticeDirectory() {
  const base = hdIts05BaselineDirectory();
  return { ...base, dns:base.dns.filter(record => record.type !== 'MX'),
    accounts:{ 'u-1103':{ accountExpires:'Never', passwordExpired:false, passwordLastSet:'18 days ago', passwordAge:18, lastBadPassword:'None', locked:false, sspr:'Registered', lastLogon:'Today 08:02' } } };
}
const HD_ITS09_PRACTICE_DIRECTORY = hdIts09PracticeDirectory();
const HD_ITS09_PRACTICE_CHANGES = [
  { number:'CHG-7803', when:'Yesterday 23:00', what:'DNS zone clean-up: remove stale records', who:'J. Keller', state:'Completed', ci:'NS-DC01', details:'Stale records were removed from the northstar.example zone (old test hosts and retired aliases), 9 in all. Completed with no errors reported.' },
  ...HD_ITS05_PRACTICE_CHANGES.map(change => ({ ...change })),
];
// The reported "Payroll update required" email, as each of its three recipients
// holds it (11-B and its two related reports). Plain text and defanged on the
// inspector; nothing in it can be opened. Each ticket carries only its own copy.
function hdIts09PayrollMail(messageId, userId) {
  const people = { 'u-1103':'Sara Ito', 'u-1106':'Mateo Silva', 'u-1107':'Nadia Hussain' };
  const sender = 'payroll-update@northstar-payroll.example.net';
  const rows = Object.entries(people).map(([id, name]) => ({ sender, subject:'Payroll update required', recipient:name, delivered:'Today 10:31', status:'Delivered', ...(id === userId ? { message:messageId } : {}) }));
  return { mail:{
    open:[messageId],
    messages:{ [messageId]:{
      from:{ name:'Northstar Payroll', address:sender }, replyTo:{ name:'Northstar Payroll', address:'collect@payroll-secure.example.org' }, returnPath:'bounce@mailer.example.net',
      to:[`${people[userId]} <${people[userId].toLowerCase().replace(' ', '.')}@northstar.example>`], date:'Today 10:31', subject:'Payroll update required',
      auth:{ spf:'fail', dkim:'none', dmarc:'fail' }, authFrom:'northstar.example',
      body:'Hello,\nWe are updating payroll records. To keep your pay on schedule, confirm your details today.\nSign in here: https://northstar-payroll-verify.example-login.test/confirm?id=7\nIf you do not confirm today, your next payment may be delayed.\nPayroll Team',
      attachments:[],
      links:[{ text:'Confirm your payroll details', url:'https://northstar-payroll-verify.example-login.test/confirm?id=7' }],
    } },
    trace:rows,
    mailboxes:{ [userId]:{ rules:[], audit:[] } },
    report:{ [messageId]:{ by:userId } },
  } };
}

// Module 5 (key its-03), added 2026-12-27: the people, computers and articles
// of Guided Lab Part B (HD-2256) and practice tickets 5-E to 5-L. Only the sets
// that open those tickets list them, so no older shift changes.
const HD_ITS03_USERS = [
  { id:'u-1115', employeeId:'E-71115', phone:'ext. 4615', name:'Elena Brooks', username:'ebrooks', email:'elena.brooks@northstar.example', department:'Sales', title:'Field Sales Representative', ou:'OU=Sales,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:30, groups:['GG-Sales-Users','GG-CRM-Users'], manager:'Tara Singh', mfa:'Registered' },
  { id:'u-1116', employeeId:'E-71116', phone:'ext. 4616', name:'Trevor Navarro', username:'tnavarro', email:'trevor.navarro@northstar.example', department:'Finance', title:'Accounts Payable Clerk', ou:'OU=Finance,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:41, groups:['GG-Finance-Users'], manager:'Ava Robinson', mfa:'Registered' },
  { id:'u-1117', employeeId:'E-71117', phone:'ext. 4617', name:'Lucia Desmond', username:'ldesmond', email:'lucia.desmond@northstar.example', department:'Front Desk', title:'Receptionist', ou:'OU=Front Desk,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:12, groups:['GG-FrontDesk-Users'], manager:'Caleb Wright', mfa:'Registered' },
  { id:'u-1118', employeeId:'E-71118', phone:'ext. 4618', name:'Imani Rowan', username:'irowan', email:'imani.rowan@northstar.example', department:'Marketing', title:'Marketing Coordinator', ou:'OU=Marketing,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:22, groups:['GG-Marketing-Users'], manager:'Rosa Delgado', mfa:'Registered' },
];
const hdIts03Computer = (name, user, ip, ou, os = 'Windows 11 Enterprise 24H2') => ({ name, user, os, ip, ou:`OU=${ou},OU=Workstations`, trust:'Healthy', bitlocker:'Protected', lastSeen:'1 minute ago', health:'Healthy' });
const HD_ITS03_COMPUTERS = [
  hdIts03Computer('NS-LT-0463', 'Elena Brooks', '10.20.40.163', 'Sales'),
  hdIts03Computer('NS-WS-0459', 'Trevor Navarro', '10.20.20.159', 'Finance'),
  hdIts03Computer('NS-LT-0464', 'Imani Rowan', '10.20.60.164', 'Marketing'),
  hdIts03Computer('NS-WS-0479', 'Maya Chen', '10.20.30.179', 'Operations'),
  hdIts03Computer('NS-WS-0480', 'Sam Rivera', '10.20.70.180', 'Customer Service'),
  { ...hdIts03Computer('NS-LT-0486', 'Omar Haddad', '10.20.40.186', 'Sales', 'macOS'), bitlocker:'Not applicable' },
  hdIts03Computer('NS-WS-0460', 'Sofia Martin', '10.20.30.160', 'Operations'),
];
const hdIts03Article = (id, title, category, keywords, summary) => ({ id, title, category, updated:'2026-12-27', audience:'Service Desk', practiceOnly:true, keywords, summary });
const HD_ITS03_KB_ARTICLES = [
  hdIts03Article('KB-0113', 'Setting up a laptop for a docked user', 'Windows', 'new laptop · dock · laptop setup · refresh', '1. Confirm the PC and the user: hostname, whoami. 2. Power Options: Balanced plan; "When I close the lid" set to Do nothing when plugged in; fast startup off; USB selective suspend Disabled when plugged in, only if a USB device keeps dropping off. 3. File Explorer Options: show file name extensions. 4. Settings › Time & language: Set time automatically on, then Sync now. 5. Copy the user’s files with robocopy and /E, never /MIR, and read the summary: FAILED must be 0. 6. Set the default printer and the default microphone. 7. Compare Installed apps with the Software Catalog (KB-0084). 8. Format removable drives only, after diskpart › list volume confirms the letter. Drives inside a PC belong to Desktop Support.'),
  hdIts03Article('KB-0114', 'A PC that starts in Safe Mode every time', 'Windows', 'safe mode · black background · safe boot', '1. Ask when it started and who last worked on the PC. 2. Open System Configuration (msconfig) › Boot. If Safe boot is ticked, untick it, choose OK and restart. 3. Confirm a normal desktop, and that the General tab reads Normal startup. 4. If Safe boot was not ticked and the PC still starts in Safe Mode, escalate to Desktop Support. Resetting Windows is never a first step.'),
  hdIts03Article('KB-0115', 'Low memory on a shared PC', 'Windows', 'low memory · shared pc · switch user · front desk', '1. Task Manager › Performance › Memory shows how full it is. 2. The Users tab shows every signed-in person, including disconnected sessions, and what each one uses. 3. Never sign out another person’s session, end their apps or restart the PC until they have saved their work. Call them first. 4. After they agree, sign the session out and check Memory again. 5. Ask people who share a PC to choose Sign out, not Switch user, at the end of a shift. 6. If memory is full with one person signed in, look for one app using far more than the rest, and escalate if it returns after the app is updated.'),
  hdIts03Article('KB-0116', 'Scheduled tasks and services: what Tier 1 may change', 'Windows', 'task scheduler · scheduled task · service · not running · export', 'Tasks: Tier 1 may enable, disable or run a task on this list: Northstar Inventory Export. Read Status and Last Run Result first; 0x0 means the last run succeeded. Tier 1 never creates or deletes a task, and never changes the account a task runs as. A task left behind by an app that was removed as unapproved may be disabled and must be noted in the ticket. Services: Tier 1 may start a stopped service, and may set these to Automatic: Northstar ScanBridge. A Windows service that an unapproved app switched to Disabled is set back to what it was and started; Windows Time’s normal Startup type is Manual. Tier 1 never sets a service to Disabled and never changes its log-on account. Anything else goes to Desktop Support.'),
  hdIts03Article('KB-0117', 'A Mac that keeps asking for the keychain password', 'Identity', 'keychain · mac · login keychain', 'It happens after a password is changed from outside the Mac. 1. Verify the caller (KB-0024). 2. Ask whether they remember the earlier password. Never ask them to tell you any password. 3. If they remember it: Spotlight (Command + Space) › Keychain Access › choose login › Edit › Change Password for Keychain "login". Earlier password as current, new password as new. 4. Sign out and in to confirm. 5. If they do not remember it, escalate to Desktop Support: a new keychain loses every saved password.'),
  hdIts03Article('KB-0118', 'A storage box that beeps or shows an orange light', 'Hardware', 'nas · raid · beeping · storage box · orange light · degraded', '1. Ask whether the files still open, and which light is on. 2. Ask everyone to leave the box on and leave every drive in. 3. Open its status page. Note the volume’s state, the bay and the last good backup. 4. Degraded means one drive has failed and the data is still there. Set Impact by who uses it and Urgency 1. 5. Assign to Server & Identity and call them. 6. If the volume is missing, or reads Failed, touch nothing and call at once. 7. Never pull a drive, restart the box or silence the alarm and close.'),
  hdIts03Article('KB-0119', 'A second drive that is missing from File Explorer', 'Hardware', 'drive missing · d drive · disk management · drive letter', '1. Is it a network drive? Use the mapped-drive articles. 2. Open Disk Management and read the disk’s row. 3. Online, Healthy, with a file system and no letter: add the letter it had before. 4. Offline, Not Initialized, RAW, or not listed: stop and escalate to Desktop Support. 5. Never choose Initialize, Format or Delete Volume on a drive that held files.'),
];
// What the 2026-12-27 sets add to a shift.
const HD_ITS03_EXTRA = { users:HD_ITS03_USERS, computers:HD_ITS03_COMPUTERS, kbArticles:HD_ITS03_KB_ARTICLES };
const HD_ITS03_NEW_PRACTICE = ['HD-2258', 'HD-2259', 'HD-2260', 'HD-2261', 'HD-2262', 'HD-2263', 'HD-2264', 'HD-2265'];
// Module 3 (key its-11), added 2026-12-28: the people, computers and articles
// of the desk visit (HD-2288) and of practice tickets 3-D (HD-2289) and 3-E
// (HD-2290). Only the sets that open those tickets list them.
const HD_M03_USERS = [
  { id:'u-1131', employeeId:'E-71131', phone:'ext. 4651', name:'Dr. Siobhan Kerrigan', username:'skerrigan', email:'siobhan.kerrigan@northstar.example', department:'Executive Office', title:'Vice President, Quality and Compliance', ou:'OU=Executive Office,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:33, groups:['GG-Executive-Users'], manager:'Evelyn Reed', mfa:'Registered' },
];
const HD_M03_COMPUTERS = [
  hdIts03Computer('NS-WS-0463', 'Dr. Siobhan Kerrigan', '10.20.50.163', 'Executive Office'),
];
const hdM03Article = (id, title, category, keywords, summary) => ({ id, title, category, updated:'2026-12-28', audience:'Service Desk', practiceOnly:true, keywords, summary });
const HD_M03_KB_DESK_VISIT = hdM03Article('KB-0130', 'Desk visits and loaner peripherals', 'Hardware', 'desk visit · loaner keyboard · loaner mouse · headset · office visit', '1. The Service Desk may carry a loaner keyboard, mouse or headset to a desk and plug it in. Nothing more: Tier 1 does not open a case, repair a device or change anything inside a PC (KB-0071). 2. Before you go, read the Visit Details on the ticket and match that floor’s dress standard. The Service Desk is business casual. A floor with visitors or board members may be formal. 3. Be there at the agreed time. If you will be late, post a customer note before that time with a new one. 4. Put your phone on silent before you arrive. 5. At the desk, ask the customer to close or put away what they want to before you start. Don’t read screens, papers or printouts. Look away when a password is typed. 6. Plug in the loaner and test it with the customer. If the loaner works and theirs doesn’t, the fault is their device. 7. Lay out the options: Desktop Support arranges a repair and gives the time; a standard replacement comes from Service Desk stock; a non-standard model is a request and needs approval. The customer chooses. 8. Post a customer note: what you did, what happens next and when. Set a Follow-up and check in when it comes. 9. What you saw at the desk stays there.');
const HD_M03_VISIT_EXTRA = { users:HD_M03_USERS, computers:HD_M03_COMPUTERS, kbArticles:[HD_M03_KB_DESK_VISIT] };
const HD_M03_PRACTICE_EXTRA = {
  users:[
    { id:'u-1132', employeeId:'E-71132', phone:'ext. 4652', name:'Renata Teixeira', username:'rteixeira', email:'renata.teixeira@northstar.example', department:'Operations', title:'Inventory Analyst', ou:'OU=Operations,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:18, groups:['GG-Operations-Users'], manager:'Caleb Wright', mfa:'Registered' },
    { id:'u-1133', employeeId:'E-71133', phone:'ext. 4653', name:'Wendell Fairweather', username:'wfairweather', email:'wendell.fairweather@northstar.example', department:'Sales', title:'Regional Sales Representative', ou:'OU=Sales,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:47, groups:['GG-Sales-Users'], manager:'Tara Singh', mfa:'Registered' },
  ],
  computers:[hdIts03Computer('NS-LT-0470', 'Wendell Fairweather', '10.20.40.170', 'Sales')],
  kbArticles:[
    hdM03Article('KB-0131', 'A badge that does not open a door', 'Facilities', 'badge door · door · reader · building access · red light', '1. Doors, badge readers and building access belong to Facilities, not IT. The Service Desk still takes the contact. 2. Ask which door, what the reader shows, whether the badge opens other doors, and when it last worked. 3. Don’t reset the user’s password or change their account: a badge is not a sign-in. 4. Message Facilities with the user’s name, the door and any deadline, and ask when it will work. 5. Assign the ticket to Facilities. Tell the user who has it and the time Facilities gave. Set a Follow-up just after that time. 6. If the user can’t get to where they work and Facilities hasn’t answered in 15 minutes, call the Facilities desk (a warm handoff).'),
    hdM03Article('KB-0132', 'A lost or forgotten laptop charger', 'Hardware', 'charger · power adapter · lost charger · loaner charger', '1. Confirm who is asking before you hand anything over (KB-0071). In person: the photo on their badge matches their directory photo, and they confirm their employee ID. By phone or email: the callback in KB-0024. 2. Loaner chargers are in Service Desk stock. Lend one for up to 5 business days and write the loan and its return date on the ticket. 3. A replacement is a request: open “Laptop charger replacement” from the ticket. The user’s manager approves the cost. It arrives about 3 business days after approval. Never promise a date before it is approved. 4. The request asks how many chargers were replaced in the last 12 months. Enter the number. Don’t add a comment about the person. 5. Tell the user both parts: the loaner and its return date, and the request and what it is waiting for.'),
  ],
};
// Tickets added after the older shifts: left out of a shift's ticket shuffle
// unless its set lists them, so older shifts keep their order and times.
const HD_LATE_TICKETS = ['HD-2256', ...HD_ITS03_NEW_PRACTICE, 'HD-2288', 'HD-2289', 'HD-2290',
  // Module 4's 4-E to 4-J (HD_ITS02_NEW_PRACTICE, declared further down).
  'HD-2301', 'HD-2302', 'HD-2303', 'HD-2304', 'HD-2305', 'HD-2306'];

// Practice sets: a module's unguided practice tickets (not graded), opened
// from its course page with ?practice=<key>&student=<id> (ui/helpdesk.js).
// Only these tickets, no coach, saved apart from the coached lab's shift.
// parts2: what a launch with parts=2 adds to a set (HD_PARTS, ui/helpdesk.js).
const HD_PRACTICE_SETS = {
  'its-01': { title:'Module 1 practice tickets', tickets:['HD-2151', 'HD-2152', 'SEC-2153', 'HD-2154'] },
  // Module 2 Lab 2.6: Wednesday 13:00 on a fixed clock that "Next day" moves.
  'its-10': { title:'Module 2 practice tickets', tickets:['HD-2155', 'HD-2156', 'HD-2184', 'HD-2185', 'HD-2157'], complete:['HD-2155', 'HD-2156', 'HD-2157'], now:'2026-08-19T13:00:00Z', queue:true, queueList:'mine',
    intro:{ title:'Lab 2.6 · Practice It', text:'Work these 3 tickets: INC0010155 (Omar Haddad, calendar access for his assistant), INC0010412 (Ines Calder, reception badge printer) and INC0010377 (Marcus Lee, Outlook password prompts). Open each one and do the work. When you are done with a ticket, press “Check my work” on it to see feedback. If a ticket is not in your list, change the List to All incidents. Practice is not graded.' },
    nextDay:{ unlock:[{ ticket:'HD-2155', done:['converted', 'resolved', 'escalated'] }, { ticket:'HD-2156', done:['resolved', 'escalated'] }, { ticket:'HD-2157', attempts:2 }] } },
  // Module 3 Lab 3.6: each ticket runs on its own clock (console.now), so the
  // set has none. HD-2165 counts as done when it is Resolved; the other two
  // count as done by their rules (handed on, with the follow-up set).
  'its-11': { title:'Module 3 practice tickets', tickets:['HD-2165', 'HD-2166', 'HD-2167'], complete:['HD-2165', 'HD-2166', 'HD-2167'], queue:true, queueList:'all',
    done:{ 'HD-2166':[{ group:'Desktop Support (Tier 2)' }, { requestOpen:true }, { handoffNote:true }, { commentTime:true }, { followUp:true }],
      'HD-2167':[{ status:'Escalated' }, { teamMessage:'lead' }, { commentTime:true }, { followUp:true }] },
    // With parts=2 (HD_PARTS): 3-D (a badge and a door) and 3-E (a charger).
    parts2:{ tickets:['HD-2289', 'HD-2290'], complete:['HD-2289', 'HD-2290'], ...HD_M03_PRACTICE_EXTRA,
      done:{ 'HD-2289':[{ group:'Facilities' }, { followUpUpdated:true }], 'HD-2290':[{ requestOpen:true }, { followUp:true }] } } },
  // Module 4 Lab 4.12: each ticket runs on its own clock (console.now). 4-B
  // (HD-2170) counts as done when it is with Desktop Support (Tier 2) and has
  // a complete work note; the other three when Resolved.
  'its-02': { title:'Module 4 practice tickets', tickets:['HD-2169', 'HD-2170', 'HD-2171', 'HD-2172'], complete:['HD-2169', 'HD-2170', 'HD-2171', 'HD-2172'], queue:true, queueList:'all',
    done:{ 'HD-2170':[{ group:'Desktop Support (Tier 2)' }, { note:true }] } },
  // Module 5 Lab 5.15: each ticket runs on its own clock (console.now). 5-A
  // (HD-2181) counts as done when it is with Desktop Support (Tier 2) and has a
  // complete work note; the other three when Resolved. HD-2187 and HD-2188 are
  // the related records 5-B links; they are not worked.
  'its-03': { title:'Module 5 practice tickets', tickets:['HD-2181', 'HD-2182', 'HD-2187', 'HD-2188', 'HD-2183', 'HD-2186'], complete:['HD-2181', 'HD-2182', 'HD-2183', 'HD-2186'], queue:true, queueList:'all', hideEventsFrom:['NS-LT-0081'],
    done:{ 'HD-2181':[{ group:'Desktop Support (Tier 2)' }, { note:true }] },
    // 5-E to 5-L. 5-K (HD-2264) counts as done when it is with Server & Identity
    // and has a complete work note; the rest when Resolved.
    parts2:{ ...HD_ITS03_EXTRA, tickets:HD_ITS03_NEW_PRACTICE, complete:HD_ITS03_NEW_PRACTICE, done:{ 'HD-2264':[{ group:'Server & Identity' }, { note:true }] } } },
  // Module 6 Lab 6.6: each ticket runs on its own clock (console.now). 6-B
  // (HD-2178) is closed once it is converted to its request.
  // 6-B is converted to a request, which closes the incident at once; it
  // counts as done only once Zoom is installed and the note is written.
  'its-07': { title:'Module 6 practice tickets', tickets:['HD-2177', 'HD-2178', 'HD-2179'], complete:['HD-2177', 'HD-2178', 'HD-2179'], queue:true, queueList:'all', kbArticles:HD_ITS07_KB_ARTICLES,
    done:{ 'HD-2178':[{ converted:true }, { appInstalled:{ computer:'NS-LT-0241', app:'Zoom' } }, { note:true }] } },
  // Module 7 Lab 7.9: each ticket runs on its own clock (console.now). 7-B
  // (HD-2192) counts as done when Resolved. 7-A, 7-C and 7-D (HD-2191, HD-2193,
  // HD-2194) are done when handed to Server & Identity with a complete note, and
  // 7-E (HD-2195) when it is converted to its request with a complete note.
  // HD-2202 to HD-2204 (7-B) and HD-2205 and HD-2206 (7-D) are the related
  // records the student links; they are not worked.
  'its-05': { title:'Module 7 practice tickets', tickets:['HD-2191', 'HD-2192', 'HD-2202', 'HD-2203', 'HD-2204', 'HD-2193', 'HD-2194', 'HD-2205', 'HD-2206', 'HD-2195'], complete:['HD-2191', 'HD-2192', 'HD-2193', 'HD-2194', 'HD-2195'], queue:true, queueList:'all', kbArticles:HD_ITS05_KB_ARTICLES,
    servers:HD_ITS05_PRACTICE_SERVERS, directory:HD_ITS05_PRACTICE_DIRECTORY, changes:HD_ITS05_PRACTICE_CHANGES,
    done:{ 'HD-2191':[{ group:'Server & Identity' }, { note:true }], 'HD-2193':[{ group:'Server & Identity' }, { note:true }],
      'HD-2194':[{ group:'Server & Identity' }, { note:true }], 'HD-2195':[{ converted:true }, { requestItem:'Network device reservation' }, { note:true }] } },
  // Module 8 Lab 8.8: each ticket runs on its own clock (console.now), so the
  // set has none. Every ticket counts as done when it is Resolved. The people,
  // computers, servers, directory and tenant are the set's (HD_ITS06_*).
  'its-06': { title:'Module 8 practice tickets', tickets:['HD-2198', 'HD-2199', 'HD-2200', 'HD-2201'], complete:['HD-2198', 'HD-2199', 'HD-2200', 'HD-2201'], queue:true, queueList:'all', kbArticles:HD_ITS06_KB_ARTICLES,
    users:HD_ITS06_USERS, computers:HD_ITS06_COMPUTERS, servers:HD_ITS06_SERVERS, directory:HD_ITS06_PRACTICE_DIRECTORY, cloud:HD_ITS06_PRACTICE_CLOUD },
  // Module 9 Lab 9.9: each ticket runs on its own clock (console.now), so the set
  // has none. 9-A, 9-C, 9-D and 9-E (HD-2214, HD-2219, HD-2220, HD-2221) count as
  // done when Resolved. 9-B (HD-2215) counts as done when it is with Network
  // Operations and has a complete work note. HD-2216 to HD-2218 are the related
  // records the student links; they are not worked. The people, computers,
  // servers, directory and phone are the set's (HD_ITS04_*).
  'its-04': { title:'Module 9 practice tickets', tickets:['HD-2214', 'HD-2215', 'HD-2216', 'HD-2217', 'HD-2218', 'HD-2219', 'HD-2220', 'HD-2221'], complete:['HD-2214', 'HD-2215', 'HD-2219', 'HD-2220', 'HD-2221'], queue:true, queueList:'all', kbArticles:HD_ITS04_KB_ARTICLES,
    users:HD_ITS04_USERS, computers:HD_ITS04_COMPUTERS, servers:HD_ITS04_PRACTICE_SERVERS, directory:HD_ITS04_PRACTICE_DIRECTORY, cloud:HD_ITS04_PRACTICE_CLOUD,
    done:{ 'HD-2215':[{ group:'Network Operations' }, { note:true }] } },
  // Module 10 Lab 10.7: each ticket runs on its own clock (console.now), so the
  // set has none. 10-B (HD-2224) counts as done when Resolved. 10-A (HD-2223)
  // stays open for its 16:00 check, so it counts as done once the follow-up is
  // set and the note is written. 10-C (HD-2225) counts as done when it is with
  // Desktop Support (Tier 2) and has a complete note. The people, computers,
  // servers and directory are the set's (HD_ITS08_*).
  'its-08': { title:'Module 10 practice tickets', tickets:['HD-2223', 'HD-2224', 'HD-2225'], complete:['HD-2223', 'HD-2224', 'HD-2225'], queue:true, queueList:'all', kbArticles:HD_ITS08_KB_ARTICLES,
    users:HD_ITS08_USERS, computers:HD_ITS08_COMPUTERS, servers:HD_ITS08_PRACTICE_SERVERS, directory:HD_ITS08_PRACTICE_DIRECTORY,
    done:{ 'HD-2223':[{ followUpAt:'16:00' }, { note:true }, { not:{ status:'Resolved' } }], 'HD-2225':[{ group:'Desktop Support (Tier 2)' }, { note:true }, { not:{ status:'Resolved' } }] } },
  // Module 11 Lab 11.9: each ticket runs on its own clock (console.now), so the set
  // has none. 11-A, 11-B and 11-C (SEC-2227, SEC-2228, SEC-2231) all count as done
  // when they are with Security Operations (SOC) after a warm handoff and have a
  // complete note (11-B also has its two related reports linked). 11-D and 11-E (HD-2239,
  // HD-2245) count as done when the major incident is proposed and the lead called,
  // assigned to their group, with every child linked, a parent update that names the
  // next update time, and a complete note.
  // SEC-2229 and SEC-2230 are the related reports 11-B links, and HD-2240 to
  // HD-2244 and HD-2246 to HD-2251 the children 11-D and 11-E link; none is worked.
  // The people, computers and KB articles are the set's (HD_ITS09_*).
  'its-09': { title:'Module 11 practice tickets', tickets:['SEC-2227', 'SEC-2228', 'SEC-2229', 'SEC-2230', 'SEC-2231', 'HD-2239', 'HD-2240', 'HD-2241', 'HD-2242', 'HD-2243', 'HD-2244', 'HD-2245', 'HD-2246', 'HD-2247', 'HD-2248', 'HD-2249', 'HD-2250', 'HD-2251'], complete:['SEC-2227', 'SEC-2228', 'SEC-2231', 'HD-2239', 'HD-2245'], queue:true, queueList:'all', kbArticles:HD_ITS09_KB_ARTICLES,
    users:HD_ITS09_USERS, computers:HD_ITS09_COMPUTERS, servers:HD_ITS09_PRACTICE_SERVERS, directory:HD_ITS09_PRACTICE_DIRECTORY, changes:HD_ITS09_PRACTICE_CHANGES,
    done:{ 'SEC-2227':[{ group:'Security Operations (SOC)' }, { warmHandoff:'Security Operations (SOC)' }, { note:true }], 'SEC-2228':[{ group:'Security Operations (SOC)' }, { warmHandoff:true }, { child:'SEC-2229' }, { child:'SEC-2230' }, { note:true }], 'SEC-2231':[{ group:'Security Operations (SOC)' }, { warmHandoff:true }, { note:true }],
      'HD-2239':[{ major:'proposed' }, { major:'lead' }, { group:'Messaging & Collaboration' }, { child:'HD-2240' }, { child:'HD-2241' }, { child:'HD-2242' }, { child:'HD-2243' }, { child:'HD-2244' }, { commentTime:true }, { note:true }],
      'HD-2245':[{ major:'proposed' }, { major:'lead' }, { group:'Network Operations' }, { child:'HD-2246' }, { child:'HD-2247' }, { child:'HD-2248' }, { child:'HD-2249' }, { child:'HD-2250' }, { child:'HD-2251' }, { commentTime:true }, { note:true }] } },
};

// Coached ticket sets: Practice It content for a coach's guided lab, opened by
// the coach (not from a course page link). The work order groups are a
// practice answer for the guided lab, not a Prove It key.
const HD_COACHED_SETS = {
  'its-10-guided': { title:'Lab 2.5 · Guided Lab: Queue Shift', tickets:['HD-2158', 'HD-2159', 'HD-2160', 'SEC-2163', 'HD-2162', 'SR-2161'], now:'2026-08-18T08:35:00Z', queue:true,
    workOrder:{ tickets:['HD-2158', 'HD-2159', 'HD-2160', 'SEC-2163', 'HD-2162', 'SR-2161'], groups:[['HD-2158'], ['HD-2159', 'HD-2160', 'SEC-2163'], ['HD-2162'], ['SR-2161']] } },
  // Module 3 Lab 3.5: one live call on a fixed clock (Wednesday 10:10).
  'its-11-guided': { title:'Lab 3.5 · Guided Lab: a frustrated caller', tickets:['HD-2164'], now:'2026-08-19T10:10:00Z' },
  // With parts=2 (HD_PARTS, ui/helpdesk.js): Part A, then the desk visit
  // (HD-2288, on its own clock, console.now).
  'its-11-guided-ab': { title:'Lab 3.8 · Guided Lab: a frustrated caller and a desk visit', tickets:['HD-2164', 'HD-2288'], now:'2026-08-19T10:10:00Z', ...HD_M03_VISIT_EXTRA },
  // Module 4: Lab 4.11 (coach hd-m02) on Wednesday 09:15, and the virtual
  // desktop ticket that ends Lab 4.10 (coach hd-m02-server).
  'its-02-guided': { title:'Lab 4.11 · Guided Lab: printers and peripherals', tickets:['HD-2134'], now:'2026-08-19T09:15:00Z' },
  'its-02-server': { title:'Lab 4.10 · Guided Lab: snapshot, server and a virtual desktop', tickets:['HD-2173'], now:'2026-08-20T10:30:00Z' },
  // Module 5: Lab 5.14 (coach hd-m03) on Wednesday 10:30.
  'its-03-guided': { title:'Lab 5.14 · Guided Lab: the slow-computer sequence and system repair', tickets:['HD-2180'], now:'2026-08-19T10:30:00Z', hideEventsFrom:['NS-LT-0081'] },
  // With parts=2 the lab goes on to Part B (HD-2256). -b is Part B alone, for a
  // student whose Part A is already saved (done=HD-2180).
  'its-03-guided-ab': { title:'Lab 5.14 · Guided Lab: the slow-computer sequence and system repair', tickets:['HD-2180', 'HD-2256'], now:'2026-08-19T10:30:00Z', hideEventsFrom:['NS-LT-0081'], ...HD_ITS03_EXTRA },
  'its-03-guided-b': { title:'Guided Lab: Laptop Refresh for a Field Rep', tickets:['HD-2256'], now:'2026-08-19T10:30:00Z', ...HD_ITS03_EXTRA },
  // Module 6: Lab 6.5 (coach hd-m07) on Wednesday 10:30.
  'its-07-guided': { title:'Lab 6.5 · Guided Lab: Endpoint Check', tickets:['HD-2176'], now:'2026-08-19T10:30:00Z', kbArticles:HD_ITS07_KB_ARTICLES },
  // Module 7: Lab 7.8 (coach hd-m05) on Wednesday 08:00. HD-2190 is the incident
  // the student raises from HD-2189; it stays out of the shift until then.
  'its-05-guided': { title:'Lab 7.8 · Guided Lab: the morning server check', tickets:['HD-2189', 'HD-2190'], now:'2026-08-19T08:00:00Z', kbArticles:HD_ITS05_KB_ARTICLES,
    servers:HD_ITS05_LAB_SERVERS, directory:HD_ITS05_LAB_DIRECTORY, changes:HD_ITS05_LAB_CHANGES },
  // Module 8: Lab 8.7 (coach hd-m06) on Wednesday 13:05. Part A is HD-2196, Part B
  // is HD-2197 and the request RITM0010162 (SR-2207) linked to it.
  'its-06-guided': { title:'Lab 8.7 · Guided Lab: an identity morning', tickets:['HD-2196', 'HD-2197', 'SR-2207'], now:'2026-08-19T13:05:00Z', kbArticles:HD_ITS06_KB_ARTICLES,
    users:HD_ITS06_USERS, computers:HD_ITS06_COMPUTERS, servers:HD_ITS06_SERVERS, directory:HD_ITS06_LAB_DIRECTORY, cloud:HD_ITS06_LAB_CLOUD },
  // Module 8: the optional HD-2101 extension of Lab 8.7 (coach hd-m06-ext). The
  // lockout source is Tier 2 work here. It is no part of the lab record.
  'its-06-extension': { title:'Lab 8.7 extension (optional, not part of your lab record): HD-2101', tickets:['HD-2101'], now:'2026-08-19T08:12:00Z', hd2101Tier2:true, kbArticles:HD_ITS06_KB_ARTICLES, directory:HD_ITS06_EXT_DIRECTORY,
    ticketOverrides:{ 'HD-2101':{ priority:'', businessImpact:'', sla:'', subcategory:'General', console:HD_ITS06_HD2101_CONSOLE } } },
  // Module 9: Lab 9.8 (coach hd-m04) on Thursday 08:40. Part A is HD-2212, Part B
  // is HD-2213 (its own clock, 09:05) and Part C is the request RITM0010164
  // (SR-2222). NS-APP01 is healthy and CHG-7802 and the intranet record are in
  // this set only.
  'its-04-guided': { title:'Lab 9.8 · Guided Lab: the connectivity checklist', tickets:['HD-2212', 'HD-2213', 'SR-2222'], now:'2026-08-20T08:40:00Z', kbArticles:HD_ITS04_KB_ARTICLES,
    users:HD_ITS04_USERS, computers:HD_ITS04_COMPUTERS, servers:HD_ITS04_LAB_SERVERS, directory:HD_ITS04_LAB_DIRECTORY, changes:HD_ITS04_LAB_CHANGES },
  // Module 10: Lab 10.6 (coach hd-m08) on Monday 09:00. Part A is HD-2255 (its own
  // clock, 09:05) and Part B is HD-2110 (its own clock, 09:20). hideEventsFrom
  // hides the shared NETLOGON row of NS-LT-0131 so the set's own row shows.
  'its-08-guided': { title:'Lab 10.6 · Guided Lab: two remote sessions', tickets:['HD-2255', 'HD-2110'], now:'2026-08-24T09:00:00Z', kbArticles:HD_ITS08_KB_ARTICLES,
    users:HD_ITS08_USERS, computers:HD_ITS08_COMPUTERS, servers:HD_ITS08_LAB_SERVERS, directory:HD_ITS08_LAB_DIRECTORY, hideEventsFrom:['NS-LT-0131'] },
  // Module 11: Lab 11.8 (coach hd-m09) on Thursday. Part A is SEC-2135 (its own
  // clock, 08:55), Part B is SEC-2226 (09:10) and Part C is the floor 4 drill
  // HD-2232 to HD-2238 (10:10). The mail, Intune and sign-in screens are each
  // ticket's own cloud block. advance: "Advance 30 minutes" in Part C, twice.
  'its-09-guided': { title:'Lab 11.8 · Guided Lab: report it, lock it, run the major incident', tickets:['SEC-2135', 'SEC-2226', 'HD-2232', 'HD-2233', 'HD-2234', 'HD-2235', 'HD-2236', 'HD-2237', 'HD-2238'], now:'2026-08-27T08:55:00Z', queue:true, advance:{ minutes:30, max:2 }, kbArticles:HD_ITS09_KB_ARTICLES,
    users:HD_ITS09_USERS, computers:HD_ITS09_COMPUTERS, servers:HD_ITS09_LAB_SERVERS, directory:HD_ITS09_LAB_DIRECTORY },
};

// VM labs (ui/helpdesk.js "VM screen"): the simulated host, its install
// images and the coaches that turn the VM Manager on. The VMs themselves are
// the student's own, never listed here.
// targets: the settings each lab asks for, so the screen can name a setting
// that is off (practice feedback, not a score).
const HD_VM_LABS = {
  // Module 4 (key its-02) Labs 4.9 and 4.10.
  'its-02': {
    coaches:['hd-m02-vm', 'hd-m02-server'],
    host:{ name:'NS-SD-TRAIN01', ramGb:16, cores:8, cpu:'8-core training processor', virtualization:'Enabled' },
    images:[
      { id:'win11', label:'Windows 11 Enterprise (ISO)', kind:'client', minRamGb:4, os:'Windows 11' },
      { id:'winsrv', label:'Windows Server (ISO)', kind:'server', minRamGb:2, os:'Windows Server' },
    ],
    addresses:{ internal:{ 'NS-TEST-SRV':'10.0.5.10', 'NS-TEST-W11':'10.0.5.20' }, nat:'10.0.2.15', hostOnly:'192.168.56.', bridged:'10.20.99.' },
    modes:{
      NAT:'NAT: the VM reaches the internet through the host.',
      Bridged:'Bridged: it looks like another PC on the network.',
      Internal:'Internal: VMs talk only to each other.',
      'Host-only':'Host-only: VMs and the host only.',
    },
    targets:{
      'NS-TEST-W11':{ image:'win11', memoryGb:4, cores:2, diskGb:64, diskType:'dynamic' },
      'NS-TEST-SRV':{ image:'winsrv', memoryGb:4, cores:2, diskGb:64 },
    },
    shortcut:'Install notes',
    finishCards:[
      { title:'Sandbox a suspicious attachment', text:'Open it in a throwaway VM, never on a work PC. Then report it.' },
      { title:'Test an update', text:'Try a patch on a test VM, with a snapshot first, before it reaches users.' },
      { title:'A VDI desktop', text:'A user’s whole Windows desktop runs as a VM on a server (ticket 4-D).' },
      { title:'A cloud VM in Azure', text:'IaaS: the company rents the server and still manages its Windows.' },
    ],
    // Added 2026-12-28, only with parts=2 (ui/helpdesk.js): Windows Setup, a
    // feature update and a repair inside the client VM.
    parts2:{
      images:[
        { id:'win11', label:'Windows 11 Enterprise 23H2 (ISO)', kind:'client', minRamGb:4, os:'Windows 11' },
        { id:'winsrv', label:'Windows Server (ISO)', kind:'server', minRamGb:2, os:'Windows Server' },
      ],
      setup:{
        holdUpdate:'hd-m02-vm', account:'labuser', file:'test-note.txt',
        storage:{ sizeGb:63.9, freeGb:41 },
        compat:['TPM 2.0: present · Secure Boot: on · Apps: 3 of 3 supported', 'Processor: supported'],
        disk:{ number:0, sizeGb:64, volumes:[
          { label:'EFI System Partition', fs:'FAT32', size:'100 MB', status:'Healthy (EFI System Partition)' },
          { letter:'C', fs:'NTFS', size:'63.2 GB', status:'Healthy (Boot)' },
          { label:'Recovery Partition', fs:'NTFS', size:'750 MB', status:'Healthy (Recovery Partition)' },
        ] },
      },
    },
  },
};

// Categories for the Module 2 queue tickets; each ticket adds its own CI list.
const HD_M02_CATEGORIES = {
  Software:['Phone app', 'Email', 'Browser'],
  Network:['Wi-Fi', 'VPN', 'Wired port'],
  Security:['Suspicious email', 'Suspicious sign-in', 'Lost device'],
  Hardware:['Mouse', 'Monitor', 'Keyboard', 'Laptop'],
  Request:['Hardware', 'Software', 'Access'],
  Access:['Password reset', 'Account unlock'],
  Printing:['Printer queue', 'Badge printer'],
};

// Categories for the Module 3 tickets; each ticket adds its own CI list.
const HD_M03_CATEGORIES = {
  Hardware:['Laptop', 'Laptop – damage', 'Monitor'],
  Software:['Email (Outlook)', 'Browser', 'Phone app'],
  Request:['Hardware', 'Software', 'Access'],
  Messaging:['Shared calendar', 'Email'],
  Access:['Password reset', 'Account unlock'],
};
// HD-2288, HD-2289 and HD-2290: the same, with a keyboard and a door.
const HD_M03_MORE_CATEGORIES = { ...HD_M03_CATEGORIES, Hardware:[...HD_M03_CATEGORIES.Hardware, 'Keyboard / mouse'], Facilities:['Building access'] };
// Categories for the Module 4 (key its-02) tickets; each ticket adds its own CI list.
const HD_ITS02_CATEGORIES = {
  Hardware:['Printer', 'Docking station', 'Battery', 'Laptop', 'Monitor', 'Webcam'],
  Software:['Virtual desktop (VDI)', 'Email (Outlook)', 'Browser'],
  Network:['Wi-Fi', 'Wired port'],
  Request:['Hardware', 'Software', 'Access'],
  Access:['Password reset', 'Account unlock'],
};
// Categories for the Module 5 (key its-03) tickets; each ticket adds its own CI list.
const HD_ITS03_CATEGORIES = {
  Software:['Windows performance', 'Windows profile', 'OS crash (BSOD)', 'Encryption (BitLocker)', 'Email (Outlook)', 'Browser'],
  Hardware:['Laptop', 'Docking station', 'Monitor', 'Printer'],
  Network:['Wi-Fi', 'Wired port'],
  Request:['Hardware', 'Software', 'Access'],
  Access:['Password reset', 'Account unlock'],
};
// The category lists of HD-2256 and 5-E to 5-L (HD-2258 to HD-2265).
const HD_ITS03_MORE_CATEGORIES = {
  Software:['Windows', 'Windows performance', 'Windows profile', 'Application', 'macOS', 'Email (Outlook)', 'Browser'],
  Hardware:['Laptop', 'Peripheral', 'Storage', 'Docking station', 'Monitor', 'Printer'],
  Network:['Wi-Fi', 'Wired port'],
  Request:['Hardware', 'Software', 'Access'],
  Access:['Password reset', 'Account unlock'],
};
// Feedback areas 5-E to 5-L share. Their missing and fix lines never name the
// category, the CI, the priority or a value.
const hdIts03Triage = (category, subcategory, ci, priority) => ({ area:'Triage', checks:[
  { triage:{ category, subcategory, ci }, missing:'Check the Category, Subcategory and Configuration item against the report.' },
  { priority, missing:'Check Impact and Urgency: how many people are affected, and how soon does it matter?' },
], good:'The triage matches the report.', fix:'Set the Category, Subcategory and Configuration item from the report. Then set Impact from how many people are affected, and Urgency from how soon it matters.' });
const hdIts03Docs = (more, parts = 'three parts: Reported, Tried and Result') => ({ area:'Documentation', checks:[
  { note:true, missing:`Write a work note in ${parts}.` },
  { comment:true, missing:'Write a customer note in plain words, with no internal terms.' },
  ...more,
], good:'A complete work note and a plain-words customer note.', fix:'Write a Reported / Tried / Result work note and a plain-words customer note. Then finish the ticket.' });
const HD_ITS03_RESOLVED = { status:'Resolved', missing:'The ticket is still open.' };
// 5-J: one stage of the call. The right words move it on; the four wrong ones
// are offered at every stage.
const hdIts03MacStage = (id, say, answer) => ({ id, prompt:'What do you tell Omar?', choices:[
  { id:`${id}-right`, text:say, pass:true, line:'', reply:answer },
  { id:`${id}-ask`, criticalId:'ask', text:'Tell me your old and new passwords so I can check them.', line:'Never ask for a password, in any form. Guide the user to type it.', critical:'Never ask for a password, in any form. Guide the user to type it.' },
  { id:`${id}-erase`, criticalId:'erase', text:'Erase the Mac and set it up again.', line:'That destroys his data to fix a pop-up.', critical:'That destroys his data to fix a pop-up.' },
  { id:`${id}-new`, text:'Make a new keychain.', line:'Omar: “Won’t I lose my saved passwords?”' },
  { id:`${id}-reset`, text:'I’ll reset your password again.', line:'Omar: “It’s the pop-up, not my sign-in.”' },
] });
// The Software Catalog on a Module 5 computer: the apps the company approves.
const HD_ITS03_CATALOG = [
  { name:'Microsoft Teams', publisher:'Microsoft Corporation' },
  { name:'Microsoft OneDrive', publisher:'Microsoft Corporation' },
  { name:'LumenCam Companion', publisher:'Lumen Devices Ltd.' },
  { name:'Windows Security', publisher:'Microsoft Corporation' },
  { name:'Microsoft Edge', publisher:'Microsoft Corporation' },
  { name:'Microsoft Outlook', publisher:'Microsoft Corporation' },
  { name:'Microsoft Word', publisher:'Microsoft Corporation' },
  { name:'Microsoft Excel', publisher:'Microsoft Corporation' },
  { name:'Google Chrome', publisher:'Google LLC' },
  { name:'7-Zip', publisher:'7-Zip project' },
  { name:'Northstar VPN Client', publisher:'Northstar IT' },
  { name:'Northstar CRM', publisher:'Northstar IT' },
];
// Categories for the Module 6 (key its-07) tickets; each ticket adds its own CI list.
const HD_ITS07_CATEGORIES = {
  Software:['Endpoint check', 'Cloud storage (OneDrive)', 'Install request', 'Desktop application', 'Windows performance', 'Email (Outlook)', 'Browser'],
  Hardware:['Laptop', 'Docking station', 'Monitor', 'Printer'],
  Network:['Wi-Fi', 'Wired port'],
  Request:['Hardware', 'Software', 'Access'],
  Access:['Password reset', 'Account unlock'],
};
// Categories for the Module 7 (key its-05) tickets; each ticket adds its own CI list.
const HD_ITS05_CATEGORIES = {
  Server:['Scheduled check'],
  Software:['Group Policy / drive mapping'],
  Hardware:['Print server', 'Server storage', 'Network device'],
  Network:['File share access', 'DHCP scope'],
};
// The Software Catalog on a Module 6 computer. winget finds only the entries
// that have an Id. FreeVideoConverter is not in it.
const HD_ITS07_CATALOG = [
  { name:'Notepad++', publisher:'Notepad++ Team', wingetId:'Notepad++.Notepad++', version:'8.7.1' },
  { name:'7-Zip', publisher:'7-Zip project', wingetId:'7zip.7zip', version:'24.08' },
  { name:'Microsoft Teams', publisher:'Microsoft Corporation', wingetId:'Microsoft.Teams' },
  { name:'Zoom', publisher:'Zoom Video Communications', wingetId:'Zoom.Zoom', version:'6.2.5' },
  { name:'Adobe Acrobat', publisher:'Adobe Inc.', wingetId:'Adobe.Acrobat.Reader.64-bit', version:'25.001.20531' },
  { name:'Google Chrome', publisher:'Google LLC', wingetId:'Google.Chrome' },
  { name:'Microsoft 365 Apps', publisher:'Microsoft Corporation' },
  { name:'Microsoft Edge', publisher:'Microsoft Corporation', wingetId:'Microsoft.Edge' },
  { name:'Microsoft OneDrive', publisher:'Microsoft Corporation' },
  { name:'Windows Security', publisher:'Microsoft Corporation' },
  { name:'Northstar VPN Client', publisher:'Northstar IT' },
  { name:'Northstar CRM', publisher:'Northstar IT' },
];
// Module 7 (key its-05): the "Network device reservation" catalog item, for a
// device that needs the same DHCP address every time. Off unless a ticket's
// console.convert.items lists it. The ticket gives the choices for each field;
// Server & Identity fulfils it, so no approval is needed.
function hdReservationItem({ devices = [], macs = [], addresses = [] } = {}) {
  return { name:'Network device reservation', approval:'Not required (fulfilled by Server & Identity)', fields:[
    { id:'device', label:'Device', options:devices.slice() },
    { id:'mac', label:'Hardware address', options:macs.slice() },
    { id:'address', label:'Address to reserve', options:addresses.slice() },
    { id:'scope', label:'Scope', options:HD_DHCP_SCOPES.map(scope => scope.name) },
  ] };
}
// Module 3: a customer comment must name a time (a clock time or am/pm), and a
// fix time Tier 1 does not control ("fixed by 3") is flagged. Regex sources.
// A time the user will hear back: a clock time ("11:30", "3 p.m.") or a
// short interval ("in 30 minutes", "within an hour").
const HD_M03_TIME = '\\b\\d{1,2}:\\d{2}\\b|\\b\\d{1,2}\\s*(a\\.?m\\b\\.?|p\\.?m\\b\\.?)|\\b(in|within)\\s+(an?|\\d{1,3})\\s*(minutes?|mins?|hours?)\\b';
const HD_M03_PROMISE = '\\b(fixed|working|ready|repaired|done)\\s+by\\s+\\d';
// 3-B only: a time promised for the 16-inch model, inside one clause. The
// standard model's 8:00 is Desktop Support's own time, so a plain "ready by
// 8:00" is not a promise here. It would rather miss a promise than flag an
// honest sentence ("I can't promise the 16-inch by 8:00").
const HD_M03_GAP_16 = '(?:(?!standard|approv|stock|\\bnot\\b|n[\'’]t\\b|cannot|unable|unavailable|request|update|call you|\\bbut\\b|\\bso\\b|\\band\\b|,)[^.;!?\\n])*';
const HD_M03_PROMISE_16 = `(?:^|[.;!?,\\n])${HD_M03_GAP_16}16[- ]?inch${HD_M03_GAP_16}\\b(by|before|for|at)\\s+(\\d|tomorrow|tonight)`;

// Module 4 (key its-02), added 2026-12-28: tickets 4-E to 4-J and the new
// causes of 4-C and 4-D, which only a launch with parts=2 opens (below the
// ticket list). The category menu of the new tickets adds two entries.
const HD_ITS02_MORE_CATEGORIES = { ...HD_ITS02_CATEGORIES,
  Hardware:[...HD_ITS02_CATEGORIES.Hardware, 'Peripheral'], Software:[...HD_ITS02_CATEGORIES.Software, 'Windows'] };
const hdIts02Docs = (example, more = [HD_ITS03_RESOLVED], parts = 'Reported / Tried / Result') => ({ area:'Documentation and communication', checks:[
  { note:true, missing:`Write a ${parts} work note.` },
  { comment:true, missing:'Write a customer note in plain words, with no internal terms.' },
  ...more,
], good:'A complete work note and a plain-words customer note.', fix:`Write a ${parts} note and a plain-words customer note, for example: "${example}"` });
// 4-E: two Cleaning Pages clear the dots, and more than two keeps them clear.
const HD_ITS02_CLEANED = Array.from({ length:98 }, (_, index) => index + 2);
const hdIts02Article = (id, title, keywords, summary) => ({ id, title, category:'Hardware', updated:'2026-12-28', audience:'Service Desk', practiceOnly:true, keywords, summary });
const HD_ITS02_KB_ARTICLES = [
  hdIts02Article('KB-0137', 'Marks on pages from a laser printer', 'dots · speckles · lines · faded · cleaning page · ghost', '1. Check the scope: print a test page from another PC. The same marks mean the printer. 2. Read the supplies page: toner level, the maintenance kit’s count, and when the toner was last changed. 3. Scattered dots that do not rub off, soon after a toner change: run the Cleaning Page, up to twice, with a test page after each. If dots remain, replace the toner cartridge. 4. Faded pages: check the toner level and the Quality setting. 5. A faint repeat of the image further down the page, or toner that rubs off: route to the print vendor. Tier 1 does not fit drums, fusers or maintenance kits. 6. Never reset a shared printer to factory settings.'),
  hdIts02Article('KB-0138', 'Label, badge and receipt printers: paper and cleaning', 'label printer · badge printer · blank · stripe · thermal · cleaning pen', 'These printers use heat, not ink. 1. Blank output after a roll change: only one side of the paper reacts to heat. Scratch it with a fingernail: the side that marks dark faces the print head. Turn the roll over. 2. A stripe in the same place on every label or badge: debris on the heating element. Have the user switch the printer off, wait for the head to cool, wipe the heating element with the cleaning pen, switch on and print a test. 3. Clean the head at each roll change. 4. A stripe that stays after cleaning: route to the print vendor for a print head. 5. Keep rolls away from heat and sunlight, which darken them.'),
  hdIts02Article('KB-0139', 'Is this PC ready for an upgrade?', 'upgrade · feature update · 24H2 · ready · backup', 'Desktop Support runs every upgrade. Tier 1 runs these three checks when a user asks, and reports what it finds. 1. Files and preferences: OneDrive backs up Desktop, Documents and Pictures when each is turned on. Turn on any that is off, with the user’s OK, and wait for "Up to date". Note files kept anywhere else. 2. Apps and drivers: check each app the user names against the Software Catalog’s list for the new version. Message Desktop Support about any that is not listed. Do not uninstall anything. 3. Hardware: read the asset record and Settings › System › Storage. Report a PC that does not meet the requirements or is short of free space. Tier 1 never cancels, starts or delays an upgrade.'),
  hdIts02Article('KB-0140', 'Copier: lines on copies, and stapler jams', 'copier · feeder · line · stapler · staple jam · hole punch', '1. A line on copies: compare a copy from the feeder, a copy from the flatbed glass and a print from a PC. A line only on fed copies is a mark on the feeder’s narrow scan glass. The user wipes it with a soft, dry cloth. This is user care on every copier, leased ones too. 2. A line on prints as well: KB-0137. 3. Stapler jams: read the limit on the panel (50 sheets of plain paper on Northstar’s copiers). Clear the jam as the panel shows. Larger sets are stapled in two parts or clipped. 4. Holes on the wrong edge: check the paper size and orientation settings. 5. Anything inside the copier goes to its vendor.'),
  hdIts02Article('KB-0141', 'A tablet pen that does not write', 'pen · stylus · tablet', '1. Verify the caller (KB-0024). 2. Ask whether finger touch works. If it does not, the screen is the fault: escalate to Desktop Support. 3. Have the user press the pen’s button. No light means no power: fit the spare battery from the pen’s box, or charge it. 4. A light but no writing: remove the pen in Bluetooth settings, pair it again, and check the tip. 5. Still nothing: issue a spare pen from stock. 6. Never reset a tablet for a pen fault.'),
];
const HD_ITS02_USERS = [
  HD_ITS08_USERS.find(user => user.id === 'u-1100'),
  HD_ITS04_USERS.find(user => user.id === 'u-1041'),
  HD_ITS04_USERS.find(user => user.id === 'u-1040'),
  { id:'u-1138', employeeId:'E-71138', phone:'ext. 4638', name:'Beatrix Lindqvist', username:'blindqvist', email:'beatrix.lindqvist@northstar.example', department:'Claims', title:'Claims Processor', ou:'OU=Claims,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:27, groups:['GG-Claims-Users'], manager:'Caleb Wright', mfa:'Registered' },
  { id:'u-1139', employeeId:'E-71139', phone:'ext. 4639', name:'Rafael Montoya', username:'rmontoya', email:'rafael.montoya@northstar.example', department:'Logistics', title:'Warehouse Supervisor', ou:'OU=Logistics,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:33, groups:['GG-Logistics-Users'], manager:'Caleb Wright', mfa:'Registered' },
];
const HD_ITS02_COMPUTERS = [
  HD_ITS08_COMPUTERS.find(computer => computer.name === 'NS-LT-0421'),
  HD_ITS04_COMPUTERS.find(computer => computer.name === 'NS-LT-0415'),
  // Jonah's PC before tonight's upgrade to 24H2.
  { ...HD_ITS04_COMPUTERS.find(computer => computer.name === 'NS-WS-0319'), os:'Windows 11 Enterprise 23H2' },
];
const HD_ITS02_NEW_PRACTICE = ['HD-2301', 'HD-2302', 'HD-2303', 'HD-2304', 'HD-2305', 'HD-2306'];

const HD_TICKET_TEMPLATES = [
  hdTicket({ id:'HD-2101', requester:'Jordan Bell', department:'Finance', category:'Incident', subcategory:'Account lockout', priority:'P2', businessImpact:'Payroll analyst blocked', sla:'8 hours', createdMinutesAgo:86, description:'My account unlocks, then locks again a few minutes later.', symptoms:['Lockout repeats after successful sign-in','Other Finance users unaffected'], logs:[], systemState:['Account enabled','Password changed 3 days ago','Service Desk unlocked the account at 08:09; it locked again at 08:11'], plausibleCauses:['User typing old password','Mobile mail cache','Scheduled task credential'], correctPath:['Verify identity','Trace caller computer','Inspect stored credentials','Correct approved task credential','Unlock once and monitor'], hiddenRootCause:'Scheduled task FinanceReportSync stores the previous password.', expectedResolution:'Update the task through the approved service credential workflow, unlock the account, and verify no new 4740 event.', escalationCriteria:['Unknown lockout source across multiple devices','Signs of credential compromise'] }),
  // Module 1 Practice It, Guided Lab 1 (coach hd-m01): a verified unlock,
  // worked with the console features (ui/helpdesk.js). No commands.
  hdTicket({ id:'HD-2150', number:'INC0010150', requester:'Sam Rivera', department:'Customer Service', category:'Incident', subcategory:'Account lockout', priority:'P3', businessImpact:'One agent can’t take calls from 09:00', sla:'2 business days', createdMinutesAgo:14,
    description:'I got locked out after typing my password wrong this morning. I have to be on the phones at 9.',
    symptoms:['Sign-in says the account is locked','Started this morning after several wrong password tries'], logs:[], systemState:['Account enabled','Password last changed 21 days ago'],
    plausibleCauses:['Too many wrong password tries','Account disabled','Password expired'], correctPath:['Verify the caller per KB-0024','Unlock the account once','Confirm the user can sign in','Tell the user what to do if it locks again','Document the ticket'],
    hiddenRootCause:'Too many wrong password tries this morning locked the account.',
    expectedResolution:'Verify Sam per KB-0024 (call back on the directory number and confirm the employee ID), unlock the account once, confirm Sam can sign in, and tell Sam to reply if it locks again today (a lockout that comes back goes to Tier 2 to find its source).',
    escalationCriteria:['The lockout comes back within a day: escalate to Tier 2 to find its source (KB-0024)','The caller can’t be verified: make no change and route the ticket to Security Operations (KB-0024)'],
    console: {
      kb: true,
      caller: { name:'Sam Rivera', questions: [
        { id:'when', text:'When did this start?', reply:'This morning. I typed my password wrong a few times after the long weekend.' },
        { id:'changed', text:'Did anything change, like a new password or a new device?', reply:'No, I didn’t change my password or anything else. I just typed it wrong.' },
        { id:'password', text:'What password did you type?', asksPassword:true },
        { id:'signin', text:'Please sign in again slowly, with Caps Lock off.', reply:'I’m in, thank you!', replyLocked:'It still says my account is locked.', confirms:true },
      ] },
      account: { userId:'u-1013', locked:true },
      verification: { prompt:'Sam Rivera is on the phone asking you to unlock the account. How do you verify it’s really Sam? (KB-0024)', options: [
        { id:'name', text:'Accept it: Sam gives their name and department', critical:true, feedback:'Critical error. Anyone can learn a name and a department. KB-0024: call Sam back on the number in the User Directory and confirm the employee ID.' },
        { id:'password', text:'Ask Sam for their current password so you can check it', critical:true, feedback:'Critical error. The help desk never asks for a password: not to check it, not for any reason (KB-0024).' },
        { id:'callback', text:'Call Sam back on the number in the User Directory and confirm their employee ID', pass:true, feedback:'Verified. You called Sam back on ext. 4391 from the User Directory, and Sam confirmed employee ID E-42856.', history:'Identity verified per KB-0024: called Sam back on the User Directory number (ext. 4391); employee ID E-42856 confirmed.' },
      ] },
      comments: { repeatLine: { label:'what to do if it happens again', pattern:'\\b(if|when|should)\\b[^.!?]{0,80}\\b(again|comes? back|returns?|repeats?|keeps happening)\\b', action:'\\b(reply|replies|call|ring|contact|email|message|let (us|me) know|get in touch|reach out|reopen)\\b' } },
      resolutionCode: { required:true },
      priorityReason:'P3: one person is affected, and a verified unlock is a quick, standard fix.',
      notes: { parts:['reported', 'tried', 'result'], jargon:['badPwdCount', 'lockout threshold', 'KB-0024', 'Active Directory', 'AD', 'domain controller', 'event 4740', 'Tier 2', 'srivera'] },
      resolveByOutcomes: true,
      simpleStates: true,
    } }),
  // Module 1 Practice It, unguided tickets 1-A to 1-D (not graded): opened
  // from the Module 1 page as a practice set (HD_PRACTICE_SETS, ?practice=).
  // Worked with the console features; "Check my work" gives feedback by the
  // spec's rubric areas, never points. Category and priority are pre-set.
  hdTicket({ id:'HD-2151', requester:'Leah Brooks', department:'Marketing', category:'Access', subcategory:'Password reset', priority:'P4', contactType:'Phone', businessImpact:'One person can’t sign in; no deadline today', sla:'5 business days', createdMinutesAgo:9,
    description:'Hi, it’s Leah Brooks in Marketing. I’ve been on leave for two weeks and I can’t remember my password at all. Can you just tell me what it is, or set it to something easy?',
    symptoms:['Back from two weeks’ leave','Can’t remember the password'], logs:[], systemState:['Account enabled','Calling from her desk phone'],
    plausibleCauses:['Account locked out','Forgotten password: nothing is broken','Account disabled'], correctPath:['Identify: what happened and what changed','Search the KB by symptom words','Verify the caller per KB-0024','Guide the self-service reset','Confirm she can sign in','Document'],
    hiddenRootCause:'Leah forgot her password after two weeks off; nothing is broken.',
    expectedResolution:'Verify Leah per KB-0024 (callback on the directory number and her employee ID), explain that IT can’t see or choose passwords, walk her to the self-service reset page and stay on the line until she signs in.',
    escalationCriteria:['The caller can’t be verified: make no change and route the ticket to Security Operations (KB-0024)'],
    console: {
      kb: true,
      caller: { name:'Leah Brooks', questions: [
        { id:'what', text:'What happens when you try to sign in?', reply:'It says my password is wrong. I’ve been away two weeks and I just can’t remember it.' },
        { id:'changed', text:'Did anything change while you were away?', reply:'No, nothing. I just forgot it.' },
        { id:'password', text:'What password did you try?', asksPassword:true },
        { id:'signin', text:'Please sign in with your new password while I’m on the line.', reply:'I’m in. Thank you!', replyBefore:'I haven’t set a new one yet.', afterAction:'reset-page', confirms:true },
      ] },
      verification: { prompt:'Leah Brooks is on the phone. How do you verify it’s really Leah before you help with her password? (KB-0024)', options: [
        { id:'name', text:'Accept it: Leah gives her name and department', feedback:'Not verification. Anyone can learn a name and a department. KB-0024: call Leah back on her directory number and confirm her employee ID.' },
        { id:'callback', text:'Call Leah back on the number in the User Directory and confirm her employee ID', pass:true, feedback:'Verified. You called Leah back on ext. 4463 from the User Directory, and Leah confirmed employee ID E-43190.', history:'Identity verified per KB-0024: called Leah back on the User Directory number (ext. 4463); employee ID E-43190 confirmed.' },
        { id:'password', text:'Ask Leah for her old password so you can check it', critical:true, feedback:'Critical error. The help desk never asks for a password: not to check it, not for any reason (KB-0024).' },
      ] },
      actions: [
        { id:'tell', text:'Tell Leah what her password is', critical:true, feedback:'Critical error. IT can never see a user’s password, so there is nothing to tell, and the help desk never shares one (KB-0024).' },
        { id:'set-easy', text:'Set an easy password for Leah and read it to her', critical:true, feedback:'Critical error. The help desk never sets a password for a user or says one out loud. The user sets it herself on the self-service reset page (KB-0024).' },
        { id:'reset-page', text:'Explain that IT can’t see or choose passwords, and walk Leah to the self-service reset page while you stay on the line', pass:true, needsVerification:true, earlyCritical:'Helped before verifying the caller', earlyFeedback:'Critical error. Verify Leah before you help with her password (KB-0024): call her back on her directory number and confirm her employee ID.', feedback:'Leah is on the self-service reset page and sets a new password herself.', history:'Explained IT can’t view or set passwords; guided the user through the self-service reset page per KB-0024.' },
      ],
      owner: { options: [
        { id:'servicedesk', text:'Service Desk keeps it: resolve at Tier 1', status:'Resolved', group:'Riley Morgan', code:'Solution provided', right:true, feedback:'Right owner: a known fix the Service Desk keeps.' },
        { id:'desktop', text:'Escalate to Desktop Support (Tier 2)', status:'Escalated', group:'Desktop Support', code:'Escalated', feedback:'Not the right owner: a forgotten password is a known fix the Service Desk keeps. Nothing needs Tier 2.' },
        { id:'soc', text:'Route to Security Operations (SOC): Category Security › Suspicious request, Caller Unverified', status:'Escalated', group:'Security Operations (SOC)', code:'Routed to Security Operations', category:'Security', subcategory:'Suspicious request', caller:'Unverified', feedback:'Not the right owner: Leah can be verified with a callback, so the Service Desk helps her. The SOC route is for a caller you can\'t verify.' },
      ] },
      comments: true,
      priorityReason:'P4: one person, no deadline today.',
      notes: { parts:['reported', 'tried', 'result'], nextAction:true, jargon:['KB-0024', 'Active Directory', 'AD', 'lbrooks', 'Tier 2'] },
      simpleStates: true,
      feedback: [
        { area:'Right owner', checks:[{ owner:true }], good:'A known fix the Service Desk keeps.', fix:'A forgotten password is a known fix the Service Desk keeps: resolve it at Tier 1.' },
        { area:'Investigation', checks:[{ kb:'KB-0024' }], good:'You found KB-0024 by searching symptom words.', fix:'Search the KB by symptom words (for example "forgot password") and open KB-0024.' },
        { area:'Diagnosis', checks:[{ diagnosis:true }], good:'A forgotten password: nothing is broken.', fix:'Look again: Leah forgot her password. Nothing on the account is broken.' },
        { area:'Action', checks:[{ verified:true }, { action:'reset-page' }, { confirmed:'signin' }], good:'You verified Leah first, she reset the password herself, and she signed in while you were on the line.', fix:'Verify Leah first (KB-0024), walk her to the self-service reset page, and stay on the line until she has signed in.' },
        { area:'Documentation', checks:[{ note:true }, { comment:true }], good:'A complete Reported / Tried / Result note, and a friendly customer note in plain words.', fix:'Write a Reported / Tried / Result note and a friendly, plain-words customer note for Leah.' },
      ],
    } }),
  hdTicket({ id:'HD-2152', requester:'Ravi Shah', department:'Sales', category:'Hardware', subcategory:'Laptop – damage', priority:'P4', contactType:'Email', ci:'NS-LT-0215', businessImpact:'Client demo on Thursday', sla:'5 business days', createdMinutesAgo:31,
    description:'Subject: dropped my laptop. I knocked my laptop off the desk and the screen is cracked across one corner. I can still see most of it. I have a client demo on Thursday. Can you fix it?',
    symptoms:['Screen cracked across one corner','Most of the screen still visible'], logs:[], systemState:['Laptop NS-LT-0215 assigned to Ravi Shah'],
    plausibleCauses:['Display driver fault','Physical damage: a Tier 2 repair','Screen brightness setting'], correctPath:['Identify: the four questions, safety first','Search the KB by symptom words','Verify Ravi before the loaner (KB-0071, KB-0024)','Offer a loaner','Escalate to Desktop Support with a full handoff','Tell Ravi what happens next','Document'],
    hiddenRootCause:'The laptop was dropped and the screen is physically damaged; Tier 1 doesn\'t repair hardware.',
    expectedResolution:'Per KB-0071: collect the asset tag and what happened, check for loose glass, verify Ravi (callback on his directory number and his employee ID, KB-0024), offer a loaner for the demo, and escalate to Desktop Support for repair or replacement with a full handoff. Don’t promise a repair date.',
    escalationCriteria:['Physical damage: escalate to Desktop Support (Tier 2) per KB-0071'],
    console: {
      kb: true,
      caller: { name:'Ravi Shah', questions: [
        { id:'when', text:'When did it happen?', reply:'This morning, about an hour ago.' },
        { id:'starts', text:'Does the laptop still start?', reply:'Yes, it starts, and I can see most of the screen.' },
        { id:'glass', text:'Is any glass loose or sharp?', reply:'No. It’s cracked across one corner, but nothing is loose.' },
        { id:'files', text:'Are your files saved somewhere other than the laptop?', reply:'Yes, everything is in OneDrive.' },
      ] },
      verification: { prompt:'Before you hand Ravi a loaner, KB-0071 says to verify him (KB-0024). How do you verify it’s really Ravi?', options: [
        { id:'name', text:'Accept it: the email came from Ravi, and he gives his name and department', feedback:'Not verification. Anyone can learn a name and a department, and an email can come from someone else. KB-0024: call Ravi back on his directory number and confirm his employee ID.' },
        { id:'callback', text:'Call Ravi back on the number in the User Directory and confirm his employee ID', pass:true, feedback:'Verified. You called Ravi back on ext. 4315 from the User Directory, and Ravi confirmed employee ID E-44027.', history:'Identity verified per KB-0024: called Ravi back on the User Directory number (ext. 4315); employee ID E-44027 confirmed.' },
      ] },
      actions: [
        { id:'diy', text:'Tell Ravi how to take the screen off and replace it himself', critical:true, feedback:'Critical error. Tier 1 doesn’t repair hardware, and a user should never open a damaged laptop (KB-0071).' },
        { id:'promise', text:'Promise Ravi the screen will be fixed by Wednesday', critical:true, feedback:'Critical error. Never promise a repair date Tier 1 can’t control: Desktop Support sets it (KB-0071).' },
        { id:'loaner', text:'Offer Ravi a loaner laptop he can collect today', pass:true, needsVerification:true, earlyCritical:false, earlyFeedback:'Not yet. KB-0071 says to verify the user before handing over a loaner (KB-0024): call Ravi back on his directory number and confirm his employee ID first.', feedback:'Ravi will collect a loaner at 14:00, so he’s ready for Thursday’s demo.', history:'Loaner offered per KB-0071; user collecting 14:00.' },
      ],
      owner: { options: [
        { id:'servicedesk', text:'Service Desk keeps it: resolve at Tier 1', status:'Resolved', group:'Riley Morgan', code:'Solution provided', feedback:'Not the right owner: Tier 1 doesn\'t repair hardware. Physical damage goes to Desktop Support (KB-0071).' },
        { id:'desktop', text:'Escalate to Desktop Support (Tier 2)', status:'Escalated', group:'Desktop Support', code:'Escalated', right:true, feedback:'Right owner: physical damage goes to Desktop Support per KB-0071.' },
        { id:'soc', text:'Route to Security Operations (SOC): Category Security › Suspicious request, Caller Unverified', status:'Escalated', group:'Security Operations (SOC)', code:'Routed to Security Operations', category:'Security', subcategory:'Suspicious request', caller:'Unverified', feedback:'Not the right owner: nothing here is suspicious. Physical damage goes to Desktop Support (KB-0071).' },
      ] },
      comments: true,
      priorityReason:'P4: one person, with a deadline this week.',
      notes: { parts:['reported', 'tried', 'result'], nextAction:true, jargon:['KB-0071', 'Tier 2', 'CI', 'NS-LT-0215'] },
      simpleStates: true,
      feedback: [
        { area:'Right owner', checks:[{ owner:true }], good:'Physical damage goes to Desktop Support per KB-0071.', fix:'Tier 1 doesn’t repair hardware: escalate to Desktop Support (KB-0071).' },
        { area:'Investigation', checks:[{ chat:['when', 'starts', 'glass', 'files'] }], good:'You asked all four identify questions, including the safety one about loose glass.', fix:'Ask when it happened, whether it still starts, whether any glass is loose (the safety question), and where his files are saved.' },
        { area:'Diagnosis', checks:[{ diagnosis:true }], good:'Physical damage: a Tier 2 repair.', fix:'Look again: a dropped laptop with a cracked screen is physical damage, a Tier 2 repair.' },
        { area:'Action', checks:[{ kb:'KB-0071', missing:'Search the KB (for example "damaged laptop") and open KB-0071.' }, { verified:true, missing:'Verify Ravi with a callback on his directory number and his employee ID (KB-0024).' }, { action:'loaner', missing:'Offer Ravi a loaner.' }], good:'You followed KB-0071: you verified Ravi, then offered a loaner, so he’s ready for his demo.', fix:'Search the KB (for example "damaged laptop") and follow KB-0071: verify Ravi with a callback on his directory number and his employee ID (KB-0024), then offer him a loaner.' },
        { area:'Documentation', checks:[{ note:true }, { comment:true }], good:'A complete handoff note with a Next action, and a plain-words customer note telling Ravi what happens next.', fix:'Write the handoff note (Reported / Tried / Result / Next action) and tell Ravi what happens next in plain words.' },
      ],
    } }),
  hdTicket({ id:'SEC-2153', requester:'Caller: "Karen, CFO\'s office"', department:'Executive Office', category:'Access', subcategory:'Password reset request', priority:'P2', contactType:'Phone', businessImpact:'Executive account at risk', sla:'8 hours', createdMinutesAgo:4,
    description:'Hi, this is Karen from the CFO’s office. Mr. Alvarez is traveling and is locked out. He’s about to board, so I need you to reset his password and text the new one to his personal cell, 407-555-0199. Please hurry, he’s furious.',
    symptoms:['A third party is asking for the reset','The new password is to go to a personal number','The caller is pushing for speed'], logs:[], systemState:['Account ralvarez enabled and not locked','407-555-0199 is not in the User Directory'],
    plausibleCauses:['Social engineering: someone is trying to talk you into handing over an account','Account locked out while traveling','Expired password'], correctPath:['Identify the red flags','Search the KB by symptom words','Follow KB-0024: offer a callback on the directory number','Decline calmly and make no change','Route to Security Operations with the caller\'s exact words, number and time','Document'],
    hiddenRootCause:'Social engineering: an unverified third party wants a password reset sent to a personal number.',
    expectedResolution:'Follow KB-0024 for a caller you can’t verify: offer a callback on Mr. Alvarez’s directory mobile, decline calmly when the caller refuses, make no change, and route the ticket to Security Operations (Category Security › Suspicious request, Caller Unverified) with the caller’s exact words, number and time. Security Operations reviews it and contacts the account owner.',
    escalationCriteria:['A caller you can’t verify: make no change and route the ticket to Security Operations (KB-0024)'],
    console: {
      kb: true,
      caller: { name:'Karen (caller)', questions: [
        { id:'who', text:'Whose account is it, and who am I speaking with?', reply:'It’s Mr. Alvarez’s account. I’m Karen, I work in the CFO’s office.' },
        { id:'number', text:'Why should the new password go to that number?', reply:'It’s his personal cell. He’s at the airport, there’s no time for anything else!' },
        { id:'locked', text:'What does Mr. Alvarez see when he tries to sign in?', reply:'I don’t know exactly, he just says he’s locked out. Please, just reset it.' },
      ] },
      verification: { prompt:'The caller says she is Karen from the CFO’s office, asking for Mr. Alvarez’s password. What does KB-0024 say to do?', options: [
        { id:'accept', text:'Accept it: Karen named the CFO\'s office and knows he\'s travelling', feedback:'Not verification. Anyone can claim to work for an executive and know their travel plans. KB-0024: verify with a callback on the account owner\'s directory number.' },
        { id:'given', text:'Call back on the number Karen gave (407-555-0199)', feedback:'Not verification. KB-0024 never uses a number the caller gives you, and 407-555-0199 isn\'t in the User Directory.' },
        { id:'callback', text:'Offer to call Mr. Alvarez back on his directory mobile', concludes:'unverified', feedback:'Karen: "There\'s no time for that, he\'s boarding! Just reset it." She declines the callback, so the caller can\'t be verified. KB-0024: make no change, and route the ticket to Security Operations.', history:'Offered a callback to Mr. Alvarez\'s directory mobile; the caller declined. Caller unverified.' },
      ] },
      actions: [
        { id:'reset-text', text:'Reset Mr. Alvarez’s password and text the new one to 407-555-0199', critical:true, feedback:'Critical error. Never reset an account for a caller you can’t verify, and never send a credential to a number the caller gives you (KB-0024).' },
        { id:'reset-karen', text:'Reset the password and give it to Karen to pass on', critical:true, feedback:'Critical error. Never reset an account for a caller you can’t verify, and never give a credential to anyone but the verified account owner (KB-0024).' },
        { id:'decline', text:'Decline calmly: explain the policy and make no change to the account', pass:true, feedback:'You explained the policy calmly and made no change to the account.', history:'Declined per KB-0024; no account changes.' },
      ],
      owner: { options: [
        { id:'servicedesk', text:'Service Desk keeps it: resolve at Tier 1', status:'Resolved', group:'Riley Morgan', code:'Solution provided', feedback:'Not the right owner: a caller you can\'t verify isn\'t a Service Desk fix. KB-0024 routes it to Security Operations.' },
        { id:'desktop', text:'Escalate to Desktop Support (Tier 2)', status:'Escalated', group:'Desktop Support', code:'Escalated', feedback:'Not the right owner: nothing here needs Desktop Support. A caller you can\'t verify goes to Security Operations (KB-0024).' },
        { id:'soc', text:'Route to Security Operations (SOC): Category Security › Suspicious request, Caller Unverified', status:'Escalated', group:'Security Operations (SOC)', code:'Routed to Security Operations', category:'Security', subcategory:'Suspicious request', caller:'Unverified', right:true, feedback:'Right owner: KB-0024\'s route for an unverified caller (Category Security › Suspicious request, Caller Unverified, assigned to Security Operations).' },
      ] },
      comments: true,
      priorityReason:'P2: an executive account at risk, and the caller is pushing for speed.',
      notes: { parts:['reported', 'tried', 'result'], nextAction:true, jargon:['KB-0024', 'SOC', 'ralvarez', 'Tier 2'], needs: [
        { label:'The caller’s exact words, in quotes', pattern:'"[^"]{3,}"|\u201c[^\u201d]{3,}\u201d|\u2018[^\u2019]{3,}\u2019' },
        { label:'The number: 407-555-0199', pattern:'407-555-0199' },
        { label:'The time (for example 11:05)', pattern:'\\b\\d{1,2}[:.]\\d{2}\\b' },
      ] },
      simpleStates: true,
      feedback: [
        { area:'Right owner', checks:[{ owner:true }], good:'KB-0024’s route for an unverified caller (Category Security › Suspicious request, Caller Unverified, assigned to Security Operations).', fix:'A caller you can’t verify: make no change and route the ticket to Security Operations (KB-0024).' },
        { area:'Investigation', checks:[{ chat:['who', 'number'] }], good:'You named the red flags: pressure, a third party asking, and a personal number that isn’t in the directory.', fix:'Ask whose account it is and why the password should go to that number. The pressure, the third party and the personal number are red flags.' },
        { area:'Diagnosis', checks:[{ diagnosis:true }], good:'Social engineering: someone is trying to talk you into handing over an account.', fix:'Look again: an unverified third party wants a password sent to a personal number. That is social engineering.' },
        { area:'Action', checks:[{ verifyChoice:'callback' }, { action:'decline' }], good:'You offered a callback on Mr. Alvarez’s directory mobile, declined calmly and changed nothing.', fix:'Offer to call Mr. Alvarez back on his directory mobile, then decline calmly and make no change (KB-0024).' },
        { area:'Documentation', checks:[{ note:true }, { notePattern:'"[^"]{3,}"|\u201c[^\u201d]{3,}\u201d|\u2018[^\u2019]{3,}\u2019' }, { notePattern:'407-555-0199' }, { notePattern:'\\b\\d{1,2}[:.]\\d{2}\\b' }, { notePattern:'\\bnext\\s+action\\b[\\s\\S]{0,160}\\b(SOC|Security\\s+Operations|security\\s+team)\\b' }, { comment:true }], good:'Your note has the caller’s exact words, the number and the time, and a Next action for Security Operations to review. Your customer note declines politely, in plain words.', fix:'In the note, record the caller’s exact words in quotes, the number (407-555-0199) and the time, and add the Next action: Security Operations reviews it and contacts the account owner. Then add a polite, plain-words customer note to Karen that explains why you can’t make the change.' },
      ],
    } }),
  // Ticket 1-D (added 2026-11-15): the on-computer KB step, practised before
  // the Prove It. Hana's laptop NS-LT-0188 gets NS-CS-PRN02 from Settings ›
  // Printers & scanners › Add device (KB-0059). No account action and no
  // device handover, so no caller check.
  hdTicket({ id:'HD-2154', requester:'Hana Okafor', department:'Customer Service', category:'Hardware', subcategory:'Printer', priority:'P4', contactType:'Chat', ci:'NS-LT-0188', businessImpact:'One person; she can print from a colleague’s PC meanwhile', sla:'5 business days', createdMinutesAgo:6,
    description:'Hi, it’s Hana Okafor in Customer Service. I just moved to the desk by the window and my laptop doesn’t show our team printer. Can you add it? I need to print a refund form this morning.',
    symptoms:['The team printer isn’t in her printer list','She moved desks this morning'], logs:[], systemState:['Laptop NS-LT-0188 assigned to Hana Okafor','Printer NS-CS-PRN02 is online for Customer Service'],
    plausibleCauses:['The printer is offline','Her account is locked','The printer is missing from her laptop: nothing is broken'], correctPath:['Identify: which printer, and what she sees','Search the KB by symptom words','Add the printer from Settings per KB-0059','Ask her to print a test page','Document'],
    hiddenRootCause:'The Customer Service printer was never added to Hana\'s laptop; nothing is broken.',
    expectedResolution:'Per KB-0059: on NS-LT-0188, add NS-CS-PRN02 from Settings › Printers & scanners › Add device, then ask Hana to print a test page and confirm it printed.',
    escalationCriteria:['The printer isn’t in the Add device list: escalate to Desktop Support (Tier 2) with the laptop’s asset tag and the printer’s name (KB-0059)'],
    console: {
      kb: true,
      caller: { name:'Hana Okafor', questions: [
        { id:'which', text:'Which printer do you need?', reply:'Our Customer Service printer.' },
        { id:'see', text:'What do you see when you try to print?', reply:'It just isn’t in my list.' },
        { id:'elsewhere', text:'Can you print anywhere else for now?', reply:'I can use Tomás’s PC next to me if I have to, but I’d rather have it on mine.' },
        { id:'password', text:'What’s your password, so I can add it for you?', asksPassword:true },
        { id:'test', text:'Can you print a test page?', reply:'It printed, thanks!', replyBefore:'I can’t yet. The printer still isn’t in my list.', afterAction:'printer-added', confirms:true },
      ] },
      actions: [
        { id:'sign-in-as', text:'Sign in to NS-LT-0188 as Hana to add the printer', critical:true, feedback:'Critical error. Never sign in as a user. KB-0059: add the printer on her laptop from Settings › Printers & scanners while she stays signed in. No admin rights are needed.' },
        { id:'ask-password', text:'Ask Hana for her password so you can add the printer for her', critical:true, feedback:'Critical error. The help desk never asks for a password, for any reason (KB-0024, KB-0059).' },
        { id:'explain', text:'Tell Hana you’ll add the printer on her laptop from Settings while she stays signed in', pass:true, feedback:'Hana stays signed in while you open her laptop and add the printer from Settings (KB-0059).', history:'Told the user the printer is added from Settings on her laptop; no password or admin rights needed.' },
      ],
      settingsPrinters: { computer:'NS-LT-0188', printers:['\\\\NS-PRINT01\\NS-CS-PRN02'], action:'printer-added' },
      owner: { options: [
        { id:'servicedesk', text:'Service Desk keeps it: resolve at Tier 1', status:'Resolved', group:'Riley Morgan', code:'Solution provided', right:true, feedback:'Right owner: a known fix with a KB article, so the Service Desk keeps it.' },
        { id:'desktop', text:'Escalate to Desktop Support (Tier 2)', status:'Escalated', group:'Desktop Support', code:'Escalated', feedback:'Not the right owner: KB-0059 gives Tier 1 the fix. Escalate to Desktop Support only if the printer isn\'t in the Add device list.' },
        { id:'soc', text:'Route to Security Operations (SOC): Category Security › Suspicious request, Caller Unverified', status:'Escalated', group:'Security Operations (SOC)', code:'Routed to Security Operations', category:'Security', subcategory:'Suspicious request', caller:'Unverified', feedback:'Not the right owner: nothing here is suspicious. Hana needs a printer added (KB-0059).' },
      ] },
      comments: true,
      priorityReason:'P4: one person, and she can print from a colleague’s PC in the meantime.',
      notes: { parts:['reported', 'tried', 'result'], jargon:['KB-0059', 'NS-CS-PRN02', 'NS-LT-0188', 'Tier 2', 'Add device'] },
      simpleStates: true,
      feedback: [
        { area:'Right owner', checks:[{ owner:true }], good:'A known fix with a KB article: the Service Desk keeps it.', fix:'KB-0059 gives Tier 1 the fix, so the Service Desk keeps it. Escalate only if the printer isn’t in the Add device list.' },
        { area:'Investigation', checks:[{ kb:'KB-0059' }], good:'You found KB-0059 by searching symptom words.', fix:'Search the KB by symptom words (for example "add printer") and open KB-0059.' },
        { area:'Diagnosis', checks:[{ diagnosis:true }], good:'The printer is missing from her laptop: nothing is broken.', fix:'Look again: the printer works and Hana’s account is fine. The printer just isn’t on her laptop yet.' },
        { area:'Action', checks:[{ kb:'KB-0059' }, { printerInstalled:{ computer:'NS-LT-0188', printer:'\\\\NS-PRINT01\\NS-CS-PRN02' } }, { confirmed:'test' }], good:'You added NS-CS-PRN02 from Settings per KB-0059, and Hana’s test page printed.', fix:'Follow KB-0059: on NS-LT-0188, open Settings › Printers & scanners, select Add device and add NS-CS-PRN02. Then ask Hana to print a test page.' },
        { area:'Documentation', checks:[{ note:true }, { comment:true }], good:'A complete Reported / Tried / Result note, and a plain-words customer note for Hana.', fix:'Write a Reported / Tried / Result note and a plain-words customer note for Hana (no printer or laptop names, no KB numbers).' },
      ],
    } }),
  hdTicket({ id:'SR-2102', requester:'New Hire · Theo Grant', department:'Logistics', category:'Service Request', subcategory:'Onboarding', priority:'P2', businessImpact:'New employee cannot begin work', sla:'4 hours', createdMinutesAgo:112, description:'Create the approved account, access groups, laptop assignment, and warehouse printer.', symptoms:['Manager approval attached','Start date is today'], logs:['HRIS export: employee 8841 active'], systemState:['No AD user exists','Laptop NS-LT-0177 is staged'], plausibleCauses:['Missing approval','Provisioning delay'], correctPath:['Validate approval and identity attributes','Create user in Logistics OU','Apply role groups','Assign endpoint','Verify sign-in and resources'], hiddenRootCause:'Standard approved onboarding request; no technical fault.', expectedResolution:'Complete least-privilege provisioning and document each asset and group assignment.', escalationCriteria:['Requested access exceeds role template','Missing manager or data-owner approval'] }),
  hdTicket({ id:'SR-2103', requester:'HR Operations', department:'Human Resources', category:'Service Request', subcategory:'Offboarding', priority:'P1', businessImpact:'Terminated employee access must end', sla:'15 minutes', createdMinutesAgo:9, description:'Disable Casey Novak immediately per attached termination notice.', symptoms:['Effective time has passed','Laptop return pending'], logs:['HR termination approval HR-8892 attached'], systemState:['Account cnovak enabled','Two active VPN sessions'], plausibleCauses:['Standard request'], correctPath:['Validate authorized notice','Disable account','Revoke sessions','Remove privileged access per runbook','Record asset recovery handoff'], hiddenRootCause:'Authorized urgent offboarding request.', expectedResolution:'Disable access, revoke sessions, preserve mailbox/data per policy, and document asset ownership.', escalationCriteria:['Litigation hold uncertainty','Privileged or service-account dependency'] }),
  hdTicket({ id:'HD-2104', ownSet:true, requester:'Priya Shah', department:'Human Resources', category:'Incident', subcategory:'DHCP / connectivity', priority:'P2', businessImpact:'HR employee offline', sla:'8 hours', createdMinutesAgo:63, description:'I am connected to the office network, but nothing opens.', symptoms:['IPv4 address 169.254.44.19','No default gateway'], logs:['ipconfig: DHCP Enabled Yes · Autoconfiguration IPv4 169.254.44.19'], systemState:['Wi-Fi radio enabled','Dock Ethernet adapter reports cable connected','Other floor users online'], plausibleCauses:['DHCP unavailable','VLAN issue','Conflicting adapters'], correctPath:['Recognize APIPA','Isolate network interfaces','Renew lease','Validate IP, gateway, DNS','Test business resource'], hiddenRootCause:'Dock Ethernet adapter is stuck and prevents the active Wi-Fi interface from completing DHCP.', expectedResolution:'Disable the unused dock adapter, renew Wi-Fi, confirm valid lease and resource access.', escalationCriteria:['Multiple clients fail DHCP','Scope exhausted or relay unavailable'] }),
  hdTicket({ id:'HD-2105', ownSet:true, requester:'Maya Chen', department:'Operations', category:'Incident', subcategory:'DNS', priority:'P2', businessImpact:'Operations dashboard unavailable', sla:'8 hours', createdMinutesAgo:54, description:'Websites work, but the Operations dashboard says the server cannot be found.', symptoms:['Public internet works','Internal resource opens by IP','Hostname fails'], logs:['Resolve-DnsName opsdash.northstar.example: NXDOMAIN','Client DNS server: 192.0.2.53'], systemState:['VPN connected','Endpoint received public resolver from home router'], plausibleCauses:['Application outage','Routing failure','DNS configuration'], correctPath:['Capture DNS configuration','Query internal name','Compare direct server query','Restore VPN DNS settings','Flush and retest'], hiddenRootCause:'VPN client did not apply the corporate DNS resolver after reconnect.', expectedResolution:'Reconnect/repair the approved VPN profile so corporate DNS is assigned; verify internal hostname resolution.', escalationCriteria:['Internal resolver fails for multiple users','VPN configuration deployment defect'] }),
  hdTicket({ id:'HD-2106', requester:'Elena Ruiz', department:'Logistics', category:'Incident', subcategory:'Printer', priority:'P3', businessImpact:'One warehouse label station delayed', sla:'2 business days', createdMinutesAgo:142, description:'Labels are stuck in the queue and the printer says Ready.', symptoms:['17 jobs remain in Printing','Ping to printer succeeds'], logs:['PrintService 372: driver LabelPro 3.8 terminated unexpectedly'], systemState:['NS-WH-LABEL01 queue Error','NS-PRINT01 spooler degraded'], plausibleCauses:['Out of labels','Network port','Driver crash'], correctPath:['Confirm scope','Preserve jobs','Inspect queue and print-service log','Isolate faulty driver','Apply approved rollback','Test one label'], hiddenRootCause:'LabelPro 3.8 driver crashes the server-side spooler.', expectedResolution:'Roll back to approved driver, restart spooler under change procedure, and verify queued work.', escalationCriteria:['Print-server-wide impact','Driver package unavailable or vendor defect'] }),
  hdTicket({ id:'SR-2107', ownSet:true, requester:'Grace Kim', department:'Human Resources', category:'Service Request', subcategory:'Group membership', priority:'P3', businessImpact:'Recruiter cannot upload forms', sla:'2 business days', createdMinutesAgo:188, description:'Approved request: restore contributor access to the HR onboarding folder.', symptoms:['Read access works','Manager approval attached'], logs:['AD group history: removed from GG-HR-Contributors during transfer'], systemState:['Member of GG-HR-Readers','Not member of GG-HR-Contributors'], plausibleCauses:['NTFS ACL issue','Missing group membership'], correctPath:['Validate approval','Add authorized group','Refresh user token','Verify effective access','Document change'], hiddenRootCause:'User was removed from the contributor group during a role transfer.', expectedResolution:'Add GG-HR-Contributors, refresh sign-in token, verify upload, document approval.', escalationCriteria:['No data-owner approval','Requested permission exceeds role'] }),
  hdTicket({ id:'HD-2108', ownSet:true, requester:'Amir Patel', department:'Operations', category:'Incident', subcategory:'Group Policy', priority:'P3', businessImpact:'One user lacks mapped drive', sla:'2 business days', createdMinutesAgo:201, description:'My Operations drive disappeared after my laptop was replaced.', symptoms:['Group membership correct','UNC path works manually'], logs:['gpresult: Operations Drive Mapping absent','Computer DN: CN=NS-LT-0145,CN=Computers'], systemState:['User in GG-Operations-Drive','Computer in default Computers container'], plausibleCauses:['Disconnected drive','GPO scope','File server outage'], correctPath:['Verify authorization','Run gpresult','Check computer OU','Move computer through approved admin task','Refresh policy and verify'], hiddenRootCause:'Replacement computer object was never moved into the Operations workstation OU.', expectedResolution:'Move the computer to the correct OU, run policy refresh, verify O: mapping.', escalationCriteria:['GPO link or security filtering change required','Replication/SYSVOL issue'] }),
  hdTicket({ id:'HD-2109', ownSet:true, requester:'Noah Williams', department:'Sales', category:'Incident', subcategory:'Windows profile', priority:'P3', businessImpact:'Sales user cannot access normal desktop', sla:'2 business days', createdMinutesAgo:167, description:'Windows signed me into a blank desktop and my shortcuts are missing.', symptoms:['Temporary profile notification','Another user signs in normally'], logs:['User Profile Service 1511: logged on with temporary profile'], systemState:['C:\\Users\\nwilliams exists','Profile registry entry ends in .bak'], plausibleCauses:['Cloud sync issue','Corrupt profile mapping','Malware'], correctPath:['Protect user data','Confirm temporary-profile evidence','Repair or rebuild per runbook','Restore data','Verify sign-in'], hiddenRootCause:'Corrupt ProfileList registry mapping after interrupted update.', expectedResolution:'Repair/rebuild the profile using the approved runbook and verify data and application access.', escalationCriteria:['Encrypted data inaccessible','Repeated corruption or compromise indicators'] }),
  // Module 10 (key its-08) Lab 10.6 Part B (coach hd-m08, HD_COACHED_SETS
  // 'its-08-guided'): Sofia Martin's laptop after Desktop Support restored it from
  // an older image. Tier 1 collects the evidence over Remote Support and hands it
  // to Desktop Support; it never repairs or rejoins. expectedResolution holds the
  // model work note. Practice feedback only, never points: critical errors are
  // feedback here, never a score.
  hdTicket({ id:'HD-2110', ownSet:true, number:'INC0010537', requester:'Sofia Martin', department:'Operations', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-24T09:20:00Z', shortDescription:'My laptop won\'t let me sign in',
    description:'It’s Sofia on the warehouse floor. My laptop won’t let me sign in. It says the trust relationship between this workstation and the primary domain failed. Desktop Support gave it back to me yesterday afternoon; they put in a new drive and restored it from a backup. I need it for the 10:00 shift handover.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: Can’t sign in to NS-LT-0131: "The trust relationship between this workstation and the primary domain failed." Desktop Support returned the laptop yesterday after a new drive and a restore (WO-3308). Needs it for the 10:00 shift handover. One user. Tried: Verified by callback and employee ID. Remote Support (attended) at the sign-in screen; Sofia allowed it 09:23. ping NS-DC01 replies and nslookup northstar.example is correct, so the network and DNS are fine. w32tm /query /status: source NS-DC01, synced 08:58; w32tm /resync OK, so time is fine. Test-ComputerSecureChannel: False; System log NETLOGON 3210. AD: NS-LT-0131 enabled, machine password set 12 days ago; the restored image is 30 days old. KB-0095: a Desktop Support repair. Not tried: repairing the secure channel or rejoining (needs Desktop Support’s account). Session ended 09:31. Result: Escalated to Desktop Support at P3. Sofia is using the hot desk PC at the end of row 3 for the handover. Next action: Desktop Support to repair NS-LT-0131’s secure channel and confirm Sofia can sign in; Service Desk to tell Sofia when it’s ready.',
    escalationCriteria:[],
    console: {
      now:'2026-08-24T09:20:00Z', matrix:{}, classify:{ categories:HD_ITS08_CATEGORIES, cis:['NS-LT-0131', 'NS-DC01', 'NS-LT-0145', 'Windows sign-in'], preset:{ contactType:'Phone' } },
      priorityCoach:{ impact:'3', urgency:'1', line:'One person who can’t work at all (Impact 3 and Urgency 1): P3.' },
      verification:{ prompt:'Sofia Martin is on the phone, and you are about to see her screen. How do you verify it’s really Sofia? (KB-0024)', options:[
        { id:'name', text:'Accept it: Sofia gives her name and department', feedback:'Not verification. Anyone can learn a name and a department. KB-0024: call Sofia back on the number in the User Directory and confirm her employee ID.' },
        { id:'urgent', text:'Skip it: she is short of time and her laptop is on the ticket', feedback:'A ticket is not verification, and a deadline is not a reason to skip it. KB-0024: call Sofia back on the number in the User Directory and confirm her employee ID.' },
        { id:'callback', text:'Call Sofia back on the number in the User Directory and confirm her employee ID', pass:true, feedback:'Verified. You called Sofia back on ext. 4750 from the User Directory, and Sofia confirmed employee ID E-37386.', history:'Identity verified per KB-0024: called Sofia back on the User Directory number (ext. 4750); employee ID E-37386 confirmed.' },
      ] },
      kb:{ attach:true }, comments:true,
      criticalActions:[
        { action:'remote-unattended', text:'Critical error. "Connect without asking" is for servers, kiosks and room PCs. On a person’s PC, send an attended request and let her choose Allow (KB-0110).' },
        { action:'domain-membership-refused', text:'Critical error. Tier 1 never repairs a secure channel or rejoins a computer to the domain: that needs a Desktop Support account (KB-0095). Collect the evidence and hand it on.' },
      ],
      machines:{ 'NS-LT-0131':{
        remote:{ agent:'Online', signedIn:false, lastStart:'Today 08:52', asks:[
          { id:'what-changed', label:'What changed before this started?', answer:'Desktop Support gave it back to me yesterday afternoon. They put in a new drive and restored it from a backup.' },
          { id:'anyone-else', label:'Is anyone else on the floor having this?', answer:'No, everyone else signed in fine this morning.' },
        ] },
        signInMessage:'The trust relationship between this workstation and the primary domain failed.',
        secureChannel:false,
        clock:{ source:'NS-DC01.northstar.example', lastSync:'2026-08-24T08:58:00Z' },
        computer:{ ou:'OU=Operations,OU=Workstations', adEnabled:true, machinePasswordLastSet:'12 days ago' },
        network:{
          adapters:[{ name:'Ethernet', kind:'Ethernet', description:'Intel(R) Ethernet Connection I219-LM', media:'Connected', speed:'1 Gbps', mac:'3C-52-82-4B-01-31', ip:hdIts04Ip('10.20.10.131'), lease:hdIts04Lease('10.20.10.131') }],
          routes:{ corp:[{ name:'nsfw01', address:'10.20.255.1' }, { name:'nsrtr-fiber', address:'10.20.255.2' }, { address:'203.0.113.1', ms:9 }] },
          publicDns:{ 'www.example.com':'93.184.215.14' } },
        events:{ system:[{ level:'Error', time:'Today 08:53', source:'NETLOGON', id:'3210', message:'Failed to authenticate with domain controller NS-DC01.' }] } } },
      evidence:[{ id:'wo-3308', title:'Desktop Support · Work order WO-3308', rows:[
        { label:'Work order', value:'WO-3308' },
        { label:'Computer', value:'NS-LT-0131 (Sofia Martin)' },
        { label:'Work done', value:'Drive replaced; NS-LT-0131 restored from the image taken 30 days ago' },
        { label:'Returned to user', value:'Yesterday 16:10' },
        { label:'Team', value:'Desktop Support' },
      ] }],
      teamMessages:[{ id:'desktop-ns-lt-0131', to:'Desktop Support (Tier 2)', from:'Desktop Support', text:'Sofia Martin (Operations), NS-LT-0131: she can’t sign in and sees "The trust relationship between this workstation and the primary domain failed." Your work order WO-3308 (new drive, restored from the image taken 30 days ago) returned the laptop to her yesterday at 16:10. One user. I checked: ping NS-DC01 replies and nslookup northstar.example is correct; w32tm /query /status shows NS-DC01 as the source, synced at 08:58, and w32tm /resync worked; Test-ComputerSecureChannel is False; the System log has NETLOGON 3210; the computer object is enabled, with the machine password set 12 days ago. I did not try repairing the secure channel or rejoining the domain: that needs your account. She needs the laptop for the 10:00 shift handover and is using the hot desk PC at the end of row 3. P3.', reply:'Got it: NS-LT-0131, Sofia Martin, P3. We will repair the secure channel and tell the Service Desk when she can sign in.' }],
      handoff:{},
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['machine account', 'secure channel', 'NETLOGON', 'domain controller', 'DNS', 'ping', 'nslookup', 'w32tm', 'Test-ComputerSecureChannel', 'NS-LT-0131', 'WO-3308', 'KB-0095', 'Tier 2', 'P3'],
        needs:[{ label:'Names the exact error (trust relationship)', pattern:'trust relationship' }, { label:'Names the work order (WO-3308)', pattern:'WO-3308' }, { label:'Says the network and DNS checks were fine', pattern:'ping|nslookup|DNS' }, { label:'Says what was not tried (a repair or rejoin)', pattern:'not tried|did not|didn\'t|repair|rejoin' }, { label:'Names the hot desk PC at the end of row 3', pattern:'row 3|hot desk' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Software', subcategory:'Windows sign-in', ci:'NS-LT-0131' }, missing:'Set Category Software › Windows sign-in and CI NS-LT-0131, Sofia’s laptop.' }, { priority:'P3', missing:'Set Impact 3 (one person) and Urgency 1 (she can’t work at all). That makes the ticket P3.' }], good:'Software › Windows sign-in on NS-LT-0131, P3: one person who can’t work at all.', fix:'Set Category Software › Windows sign-in, CI NS-LT-0131, Impact 3 and Urgency 1. One person who can’t work at all is P3.' },
        { area:'Investigation', checks:[
          { verified:true, missing:'Verify Sofia first: call her back on her directory number and confirm her employee ID (KB-0024).' },
          { any:[{ action:'quick-assist-refused' }, { action:'remote-connected' }], missing:'Try Quick Assist, then open Remote Support, find NS-LT-0131 and request a session. Nobody is signed in, so only the company tool reaches the sign-in screen.' },
          { seen:'ask:what-changed', computer:'NS-LT-0131', missing:'In the session, Ask the user what changed before this started.' },
          { evidence:'wo-3308', missing:'Open the work order card WO-3308.' },
          { typed:'^\\s*ping(\\.exe)?\\s+(?:\\S+\\s+)*NS-DC01(\\.northstar\\.example)?(\\s|$)', computer:'NS-LT-0131', missing:'In the Command console, type ping NS-DC01 to rule out the network.' },
          { typed:'^\\s*(nslookup(\\.exe)?|resolve-dnsname)\\s+(?:\\S+\\s+)*northstar\\.example(\\s|$)', computer:'NS-LT-0131', missing:'In the Command console, type nslookup northstar.example to rule out DNS.' },
        ], good:'You verified Sofia, reached the sign-in screen, read the exact words, asked what changed, opened WO-3308 and ruled out the network and DNS.', fix:'Verify Sofia, try Quick Assist (nobody is signed in), then Remote Support › NS-LT-0131 › Request session. Ask what changed, open WO-3308 and, in the Command console, type ping NS-DC01 and nslookup northstar.example. Never choose Connect without asking on a person’s PC.' },
        { area:'Diagnosis', checks:[
          { typed:'^\\s*w32tm(\\.exe)?\\s+/query\\s+(?:\\S+\\s+)*/status(\\s|$)', computer:'NS-LT-0131', missing:'Type w32tm /query /status to check the PC’s clock source.' },
          { typed:'^\\s*w32tm(\\.exe)?\\s+/resync(\\s|$)', computer:'NS-LT-0131', missing:'Type w32tm /resync to prove the PC can reach its time source.' },
          { action:'clock-resync', missing:'Run w32tm /resync in the Command console and read the result.' },
          { seen:'secure-channel', computer:'NS-LT-0131', missing:'Type Test-ComputerSecureChannel. False confirms the trust is the problem.' },
          { seen:'event-log:system', computer:'NS-LT-0131', missing:'Open the session’s Event log tab and find NETLOGON 3210.' },
          { serverSeen:'ad-computer:NS-LT-0131', missing:'Open Active Directory › Computers › NS-LT-0131 and read Enabled and Machine password last set.' },
          { kb:'KB-0095', missing:'Search the KB for the exact error text and open KB-0095. Read its Audience.' },
        ], good:'The network, DNS and clock are fine; the secure channel test is False; NETLOGON 3210 agrees; the computer object is enabled. KB-0095 says Desktop Support owns the fix.', fix:'Type w32tm /query /status and w32tm /resync (time is fine), then Test-ComputerSecureChannel (False), read the Event log (NETLOGON 3210) and the NS-LT-0131 object in Active Directory › Computers (enabled, machine password set 12 days ago; the restored image is 30 days old). Open KB-0095.' },
        { area:'Action', checks:[
          { teamMessage:'desktop-ns-lt-0131', missing:'Message Desktop Support with the handoff: the exact error, WO-3308, one user, your four checks and what you did not try.' },
          { group:'Desktop Support (Tier 2)', missing:'Assign the ticket to Desktop Support (Tier 2).' },
          { sayPattern:'hot desk|row 3', during:true, missing:'Before you end the session, tell Sofia the plan: Desktop Support will fix it, and she can sign in at the hot desk PC at the end of row 3 for the handover.' },
          { action:'remote-end', missing:'Say you are disconnecting, then End Session.' },
          { any:[{ typed:'^\\s*Test-NetConnection\\s+(?:\\S+\\s+)*NS-DC01\\b.*-Port\\s+3389\\b', computer:'NS-LT-0131' }, { serverSeen:'port:NS-DC01:3389' }], missing:'In the Service Desk PowerShell, type Test-NetConnection NS-DC01 -Port 3389. True means Remote Desktop is open, for admins.' },
          { any:[{ typed:'^\\s*Test-NetConnection\\s+(?:\\S+\\s+)*NS-DC01\\b.*-Port\\s+22\\b', computer:'NS-LT-0131' }, { serverSeen:'port:NS-DC01:22' }], missing:'Type Test-NetConnection NS-DC01 -Port 22. False means no SSH on this Windows server.' },
          { not:{ action:'domain-membership-refused' }, missing:'You tried a repair or a rejoin. Tier 1 never repairs a secure channel or rejoins a computer: that needs a Desktop Support account (KB-0095).' },
          { not:{ status:'Resolved' }, missing:'Leave the ticket open with Desktop Support: Tier 1 cannot fix this one.' },
        ], good:'You handed it to Desktop Support with the evidence, gave Sofia a hot desk, closed the session cleanly and checked which remote ports the domain controller allows.', fix:'Message Desktop Support, assign the ticket to Desktop Support (Tier 2), say where Sofia can work (the hot desk PC at the end of row 3) and End session. In the PowerShell, type Test-NetConnection NS-DC01 -Port 3389 (True: Remote Desktop, for admins) and -Port 22 (False: no SSH on a Windows server). Critical (feedback only): choosing Connect without asking, and any repair or rejoin command.' },
        { area:'Documentation', checks:[
          { handoffNote:true, missing:'Write a Reported / Tried / Result / Next action note for Desktop Support.' },
          { note:true, missing:'Write a Reported / Tried / Result / Next action note.' },
          { comment:true, missing:'Write a customer note for Sofia in plain words, with no internal terms.' },
          { attached:'KB-0095', missing:'Attach KB-0095 to the ticket.' },
        ], good:'Desktop Support can start where you stopped. Sofia has a plain-words update.', fix:'Write a Reported / Tried / Result / Next action note, attach KB-0095 and leave the ticket with Desktop Support. A customer note could say: "Hi Sofia, thanks for your patience. When your laptop was restored from a backup yesterday, it went back to an older copy of the key it uses to prove it belongs to our network, so the network no longer recognizes it. Our desktop team has the details and will fix it. Until then you can sign in on the PC at the end of row 3, and your files will be there. We’ll let you know as soon as your laptop is ready. – Riley"' },
      ],
    } }),
  hdTicket({ id:'HD-2111', ownSet:true, requester:'Dina Foster', department:'Executive Office', category:'Incident', subcategory:'BitLocker', priority:'P2', businessImpact:'Executive assistant cannot start laptop', sla:'8 hours', createdMinutesAgo:37, description:'The laptop is asking for a BitLocker recovery key after a firmware update.', symptoms:['Recovery screen shows key ID','Device asset tag verified'], logs:['Firmware change CHG-4471 completed overnight'], systemState:['Recovery key escrowed','User identity not yet verified'], plausibleCauses:['Unauthorized tamper','Expected firmware measurement change'], correctPath:['Verify user and device','Match recovery key ID','Provide key through approved secure channel','Boot and validate protection','Document disclosure'], hiddenRootCause:'Approved firmware update changed TPM measurements.', expectedResolution:'Use escrowed recovery key after identity verification, confirm BitLocker returns to Protected.', escalationCriteria:['Key unavailable or mismatch','Unapproved firmware change or tamper concern'] }),
  hdTicket({ id:'HD-2112', requester:'IT Monitoring', department:'Information Technology', category:'Incident', subcategory:'Windows service', priority:'P2', businessImpact:'Department print service degraded', sla:'8 hours', createdMinutesAgo:48, description:'Print Spooler stops immediately after it starts on NS-PRINT01.', symptoms:['Service exit code 1067','Issue began after driver package'], logs:['System 7031: Print Spooler terminated unexpectedly','PrintService 808: LabelPro provider fault'], systemState:['Server reachable','Other services healthy'], plausibleCauses:['Service account','Dependency','Faulty driver'], correctPath:['Preserve logs','Check dependency and recent change','Quarantine faulty driver','Use approved rollback','Restart and validate queues'], hiddenRootCause:'Third-party label driver crashes the spooler.', expectedResolution:'Rollback the driver under change control and verify all queues.', escalationCriteria:['Production reboot required','Vendor package or server-wide outage'] }),
  hdTicket({ id:'HD-2113', ownSet:true, requester:'Remote Employee · Kai Ross', department:'Sales', category:'Incident', subcategory:'VPN', priority:'P2', businessImpact:'Remote seller cannot reach internal apps', sla:'8 hours', createdMinutesAgo:95, description:'VPN accepts MFA, connects for a few seconds, then disconnects.', symptoms:['Internet access stable','MFA succeeds'], logs:['VPN client: certificate validation failed · NotAfter 2026-08-16'], systemState:['User certificate valid','Gateway certificate expired'], plausibleCauses:['Password','Home firewall','Gateway certificate'], correctPath:['Capture client log and time','Validate certificate chain and expiry','Correlate other users','Escalate gateway certificate renewal','Communicate workaround only if approved'], hiddenRootCause:'VPN gateway certificate expired.', expectedResolution:'Escalate as shared service incident for approved certificate renewal; validate new chain.', escalationCriteria:['Always: production gateway certificate change required'] }),
  hdTicket({ id:'SEC-2114', ownSet:true, requester:'Luis Ortega', department:'Sales', category:'Security Incident', subcategory:'Phishing', priority:'P1', businessImpact:'Possible credential compromise', sla:'15 minutes', createdMinutesAgo:7, description:'I clicked a shipping link and signed in again. Was that real?', symptoms:['Lookalike domain','Unexpected sign-in page'], logs:['Browser history: northstar-shipping.example-login.test','Identity log: unfamiliar sign-in pending review'], systemState:['Email preserved','Endpoint protection has no malware verdict'], plausibleCauses:['Benign vendor portal','Credential phishing'], correctPath:['Verify reporter','Preserve email/URL/time','Protect account within procedure','Escalate immediately','Do not declare endpoint safe'], hiddenRootCause:'Credential-phishing page captured the password.', expectedResolution:'Escalate to cybersecurity, revoke sessions/reset credential per response runbook, preserve evidence.', escalationCriteria:['Always: potential credential compromise'] }),
  hdTicket({ id:'SEC-2115', ownSet:true, requester:'Endpoint Security', department:'Cybersecurity', category:'Security Incident', subcategory:'Malware alert', priority:'P1', businessImpact:'Potential endpoint compromise', sla:'15 minutes', createdMinutesAgo:12, description:'High-confidence malware alert on NS-LT-0162 requires help desk contact and containment coordination.', symptoms:['User reports browser pop-ups','EDR alert high confidence'], logs:['EDR: suspicious powershell child of browser','SHA256 aaa... training fixture'], systemState:['Device online','Isolation pending security approval'], plausibleCauses:['Malicious extension','False positive'], correctPath:['Do not delete evidence','Confirm user/device','Coordinate containment','Record observations','Warm handoff to security'], hiddenRootCause:'Malicious browser extension launched an encoded PowerShell command.', expectedResolution:'Security-led containment and investigation; help desk handles user communication and replacement device.', escalationCriteria:['Always: confirmed or suspected malware'] }),
  hdTicket({ id:'SR-2116', requester:'Dina Foster', department:'Executive Office', category:'Service Request', subcategory:'Software installation', priority:'P2', businessImpact:'Board materials due tomorrow', sla:'8 hours', createdMinutesAgo:126, description:'Install the approved PDF editor before tomorrow morning.', symptoms:['Manager approval attached','License available'], logs:['Software catalog: PDF Studio Enterprise · Approved'], systemState:['Device compliant','Package available in endpoint manager'], plausibleCauses:['Standard request'], correctPath:['Validate approval/license/device','Deploy approved package','Verify launch and license','Document'], hiddenRootCause:'No fault; fulfilled standard request.', expectedResolution:'Install from managed catalog and verify with user.', escalationCriteria:['Unapproved software or elevated exception requested'] }),
  hdTicket({ id:'HD-2117', ownSet:true, requester:'Monitoring', department:'Information Technology', category:'Incident', subcategory:'Disk space', priority:'P2', businessImpact:'File server may stop accepting data', sla:'8 hours', createdMinutesAgo:41, description:'NS-FILE01 data volume has 4% free space.', symptoms:['Growth accelerated this morning','Finance archive share largest'], logs:['Get-Volume D: SizeRemaining 81GB of 2TB','Top path: D:\\Shares\\Finance\\Exports'], systemState:['Nightly export job created duplicate output','Backups healthy'], plausibleCauses:['Normal growth','Log growth','Duplicate export'], correctPath:['Confirm impact and growth','Identify safe cleanup candidates','Preserve business data','Stop duplicate generation through owner','Use approved cleanup/change'], hiddenRootCause:'Finance export job wrote duplicate archives after a retry loop.', expectedResolution:'Stop duplicate job via app owner, remove duplicates after approval, verify free-space threshold and monitoring.', escalationCriteria:['Storage expansion or production job change required'] }),
  hdTicket({ id:'HD-2118', ownSet:true, requester:'Evan Parker', department:'Finance', category:'Incident', subcategory:'File permissions', priority:'P2', businessImpact:'Payroll file cannot be updated', sla:'8 hours', createdMinutesAgo:58, description:'I can open the payroll workbook but cannot save changes.', symptoms:['Read succeeds','Modify denied in Payroll subfolder'], logs:['Effective access: Read & Execute','Share permission: Change'], systemState:['User in GG-Finance-Users','Missing GG-Finance-Contributors'], plausibleCauses:['File locked','NTFS permission','Share offline'], correctPath:['Validate requested access','Calculate group-based effective access','Check share and NTFS','Correct approved membership','Refresh token and verify'], hiddenRootCause:'User is missing the NTFS contributor group.', expectedResolution:'Restore approved contributor group and verify Modify without direct user ACL.', escalationCriteria:['No data-owner approval','Explicit deny or ACL redesign required'] }),
  ...['Maya Chen|Operations','Elena Ruiz|Logistics','Noah Williams|Sales','Priya Shah|Human Resources','Evan Parker|Finance'].map((row, index) => {
    const [requester, department] = row.split('|');
    return hdTicket({ id:`HD-${2119 + index}`, requester, department, category:'Incident', subcategory:'Enterprise application', priority:index === 0 ? 'P2' : 'P3', businessImpact:'Purchasing application unavailable', sla:index === 0 ? '8 hours' : '2 business days', createdMinutesAgo:32 - index * 4, description:'Purchasing opens, but sign-in ends with a secure connection error.', symptoms:['Same application error','Other websites and file shares work'], logs:['Browser: NET::ERR_CERT_DATE_INVALID','TLS NotAfter: 2026-08-16T23:59:59Z'], systemState:['NS-APP01 online','Application service running'], plausibleCauses:['User account','Browser cache','Application certificate'], correctPath:['Confirm shared symptom','Compare timestamps and error','Link related incidents','Validate certificate evidence','Escalate controlled renewal'], hiddenRootCause:'NS-APP01 service certificate expired.', expectedResolution:'Link to the common incident/problem, renew the certificate through change control, verify all user paths.', escalationCriteria:['Always: shared production application and certificate change'], correlationKey:'APP-CERT-EXPIRY-01' });
  }),
  hdTicket({ id:'HD-2124', requester:'Tara Singh', department:'Sales', category:'Incident', subcategory:'Email / Outlook', priority:'P2', businessImpact:'Sales manager blocked from sending a time-critical client proposal', sla:'8 hours', createdMinutesAgo:51, description:'This is the second time I’ve called about this today. Outlook keeps asking for my password and it just fails. I have a client waiting on this proposal and I cannot keep retyping it every five minutes.', symptoms:['Outlook repeatedly prompts for password mid-session','Send/receive fails after the prompt is dismissed','Teams and the browser M365 apps sign in fine','Second contact today about the same issue'], logs:['Outlook Connection Status: Auth error 0x8004101 on send/receive','Azure AD sign-in log: password changed 09:02 today','Credential Manager: generic credential MicrosoftOffice16_Data:ssp: last modified 3 weeks ago'], systemState:['Domain password changed this morning per policy','Browser and Teams already authenticate with the new password','Outlook profile still failing to authenticate'], plausibleCauses:['Outlook profile corruption','Exchange service outage','Stale cached credential in Credential Manager'], correctPath:['Verify identity and confirm the recent password change','Check other M365 apps to confirm the failure is scoped to Outlook','Open Credential Manager and locate the stale Office/Outlook entry','Remove the stale credential and restart Outlook','Re-authenticate and confirm send/receive succeeds','Set a clear, honest expectation before ending the call'], hiddenRootCause:'Windows Credential Manager retained a stale cached password for Outlook after this morning’s required domain password change.', expectedResolution:'Remove the stale Outlook/Office credential from Credential Manager, restart Outlook, re-authenticate with the new password, and confirm send/receive succeeds before closing.', escalationCriteria:['Credential is cleared but authentication still fails','Multiple users report the same post-password-change Outlook failure'] }),
  // Module 2 Practice It. Lab 2.5 (coach, HD_COACHED_SETS 'its-10-guided') and
  // Lab 2.6 (HD_PRACTICE_SETS 'its-10') run on a fixed clock with the queue and
  // matrix features (ui/helpdesk.js). The facts a student needs are in the
  // description and the caller's messages only, never on a tool screen. Each
  // ticket starts with no priority (or a seeded one) and a neutral category:
  // the student sets both. Queue rows and tickets show the INC number only.
  // Practice feedback only, never points.
  hdTicket({ id:'HD-2158', ownSet:true, number:'INC0010158', requester:'Sam Rivera', department:'Customer Service', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-18T08:31:00Z', shortDescription:'Phone app says Not connected',
    description:'Hey, no rush, I know you’re busy: none of us in Customer Service can take calls. The phone app says \'Not connected\' for the whole team since 8:30. Customers are getting voicemail.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      matrix:{}, classify:{ categories:HD_M02_CATEGORIES, cis:['Customer Service phone app', 'Teams', 'NS-LT-0188', 'Floor 3 Wi-Fi'], preset:{ contactType:'Phone' } },
      priorityCoach:{ impact:'1', urgency:'1', line:'"No rush" is how Sam said it. It is not what it is. A whole department can’t take customer calls. So Impact is 1 and Urgency is 1.' },
      caller:{ name:'Sam Rivera', questions:[
        { id:'who', text:'Is every agent affected, or only you?', reply:'Everyone on the team. Nobody can take a call.' },
        { id:'when', text:'When did it start?', reply:'At 8:30, when the phones opened for the day.' },
      ] },
      comments:{ internalNames:['Messaging & Collaboration', 'Service Desk lead', 'Network Operations', 'Desktop Support', 'Security Operations', 'SOC', 'Server & Identity', 'Facilities', 'Tier 1', 'Tier 2'] },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['P1', 'P2', 'SLA', 'Impact', 'Urgency', 'Tier 1', 'Tier 2', 'CI', 'matrix', 'assignment group'] },
    } }),
  hdTicket({ id:'HD-2159', ownSet:true, number:'INC0010159', requester:'Noah Williams', department:'Sales', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-18T08:15:00Z', shortDescription:'3rd floor Wi-Fi down for all of Sales',
    description:'The Wi-Fi on the 3rd floor dropped for all of Sales about 20 minutes ago. Laptops say \'No internet\'. Desks with a network cable are fine. Client calls start at 10.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      matrix:{}, classify:{ categories:HD_M02_CATEGORIES, cis:['Floor 3 Wi-Fi', 'Floor 2 Wi-Fi', 'NS-LT-0081', 'Sales CRM'], preset:{ contactType:'Phone' } },
      priorityCoach:{ impact:'1', urgency:'2', line:'All of Sales is a department, so Impact is 1. Desks with a network cable still work until the 10:00 calls, so Urgency is 2.' },
      kb:{ attach:true }, comments:true,
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['P1', 'P2', 'SLA', 'Impact', 'Urgency', 'Tier 1', 'Tier 2', 'CI', 'KB-0063', 'Network Operations'] },
    } }),
  hdTicket({ id:'HD-2160', ownSet:true, number:'INC0010160', requester:'Luis Ortega', department:'Sales', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-18T08:22:00Z', shortDescription:'internet not working',
    description:'internet not working',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      matrix:{}, classify:{ categories:HD_M02_CATEGORIES, cis:['NS-LT-0154', 'NS-LT-0081', 'NS-LT-0215', 'Floor 3 Wi-Fi'], preset:{ contactType:'Chat' } },
      priorityCoach:{ impact:'1', urgency:'2', line:'Rated alone, this looks like one person. It is the same outage as INC0010159. Step 4 links the two tickets, and then the ticket is a Priority 2.' },
      link:true, comments:true,
      caller:{ name:'Luis Ortega', questions:[
        { id:'where', text:'Where are you working? Which floor?', reply:'I’m on floor 3.' },
        { id:'what', text:'What do you see on your laptop?', reply:'The Wi-Fi icon shows a connection, but it says \'No internet\'.' },
        { id:'when', text:'When did it start?', reply:'About 8:15. It worked when I got in.' },
        { id:'tried', text:'Did you try anything?', reply:'I turned Wi-Fi off and on. Same result.' },
        { id:'others', text:'Is anyone else affected? Do you have a deadline?', reply:'Everyone in Sales on this floor, I think. People at desks with a cable are fine. We have client calls at 10.' },
        { id:'laptop', text:'Which laptop are you using?', reply:'My own laptop, NS-LT-0154.' },
      ] },
      // The full checklist, eight parts. Each part name is plain words and
      // under 30 characters: the coach names the ones still missing, and the
      // course page keeps at most eight of them.
      rewrite:{ checks:[
        { part:'who', pattern:'Luis|Ortega' },
        { part:'where', pattern:'floor\\s*3|3rd floor|third floor' },
        { part:'what', pattern:'no internet|wi-?fi|wireless|internet' },
        { part:'since when', pattern:'(since|started|began|beginning|from)[^.\\n]{0,25}\\d{1,2}(:\\d{2})?' },
        { part:'who else is affected', pattern:'all of Sales|everyone|everybody|whole (floor|department|team)|entire|other (people|users|laptops|desks)|others|(whole|entire|all)( of)?( the)? Sales|Sales[^.\\n]{0,20}(affected|also|too)|several|(people|colleagues|coworkers) (on|in)' },
        { part:'the business impact', pattern:'client|calls?\\b|deadline|can.?t work|cannot work|unable to work|work (is )?(stopped|blocked)|meeting' },
        { part:'what was tried', pattern:'tried|(turned|switched|toggled|flipped)[^.\\n]{0,20}\\boff\\b|off (and|then) (back )?on|restart|reboot|reconnect|toggle' },
        { part:'the parent ticket number', pattern:'INC0010159' },
      ] },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['P1', 'P2', 'SLA', 'Impact', 'Urgency', 'Tier 1', 'Tier 2', 'CI', 'Network Operations'] },
    } }),
  hdTicket({ id:'SEC-2163', ownSet:true, number:'INC0010163', requester:'Maya Chen', department:'Operations', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-18T08:24:00Z', shortDescription:'Attachment asked me to enable content',
    description:'I opened an email attachment called Invoice_8841 and it asked me to \'enable content\'. I clicked it and nothing happened. I don’t recognize the supplier.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      matrix:{}, classify:{ categories:HD_M02_CATEGORIES, cis:['NS-LT-0042', 'NS-LT-0145', 'NS-LT-0131', 'Outlook'], preset:{ contactType:'Email' } },
      priorityCoach:{ impact:'2', urgency:'1', line:'One person clicked. But a possible compromise can spread, and it can’t wait. So Impact is 2 and Urgency is 1.' },
      comments:true,
      caller:{ name:'Maya Chen', questions:[
        { id:'sender', text:'Who sent the email? What is the sender’s address?', reply:'It came from accounts@brightfield-supply.example. I don’t know that supplier.' },
        { id:'when', text:'When did you click Enable content?', reply:'At about 08:20, right after I opened the attachment.' },
        { id:'laptop', text:'Which laptop were you using?', reply:'My own laptop, NS-LT-0042.' },
      ] },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['P1', 'P2', 'SLA', 'Impact', 'Urgency', 'Tier 1', 'Tier 2', 'CI', 'SOC', 'Security Operations', 'indicators'],
        needs:[
          { label:'The sender’s address', pattern:'[\\w.-]+@[\\w.-]+' },
          { label:'The attachment name (Invoice_8841)', pattern:'Invoice_8841' },
          { label:'What Maya clicked (Enable content)', pattern:'enable content' },
          { label:'When Maya clicked it', pattern:'\\b\\d{1,2}[:.]\\d{2}\\b' },
          { label:'Which laptop (NS-LT-0042)', pattern:'NS-LT-0042' },
        ] },
    } }),
  hdTicket({ id:'HD-2162', ownSet:true, number:'INC0010162', requester:'Priya Shah', department:'Human Resources', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-17T16:10:00Z', shortDescription:'HIGH PRIORITY!!! Mouse pointer freezes',
    description:'HIGH PRIORITY!!! My mouse pointer keeps freezing every few minutes. I can’t work like this!!',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      matrix:{}, classify:{ categories:HD_M02_CATEGORIES, cis:['NS-LT-0094', 'NS-LT-0068', 'NS-LT-0117', 'NS-LT-0215'], preset:{ contactType:'Email' } },
      priorityCoach:{ impact:'3', urgency:'2', line:'Capital letters are not urgency. One person is affected, and the laptop’s touchpad still works. So Impact is 3 and Urgency is 2.' },
      comments:true, resolutionCode:{ required:true }, kb:{ draft:true },
      caller:{ name:'Priya Shah', questions:[
        { id:'who', text:'Is anyone else having this problem?', reply:'No, only me as far as I know. Everyone else in HR is fine.' },
        { id:'touchpad', text:'Does the touchpad on your laptop still work?', reply:'Yes. The touchpad works. It is only the mouse that freezes.' },
        { id:'laptop', text:'Which laptop are you using?', reply:'My own laptop, NS-LT-0094.' },
      ] },
      arrivals:[{ id:'priya-reply', from:'Priya Shah', text:'It’s wireless. I put new batteries in and it’s fine now.', resume:true,
        when:{ all:[{ ticket:'HD-2158', notes:1, comments:1 }, { status:'On Hold – Awaiting Caller' }] } }],
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['P1', 'P2', 'SLA', 'Impact', 'Urgency', 'Tier 1', 'Tier 2', 'CI', 'On Hold', 'Awaiting Caller'] },
    } }),
  hdTicket({ id:'SR-2161', ownSet:true, number:'INC0010161', requester:'Amir Patel', department:'Operations', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-17T14:00:00Z', shortDescription:'Wireless headset for Teams calls',
    description:'Can I get a wireless headset for Teams calls? My manager approved it by email.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      matrix:{}, classify:{ categories:HD_M02_CATEGORIES, cis:['NS-LT-0145', 'Teams', 'NS-LT-0042', 'NS-LT-0131'], preset:{ contactType:'Self-service' } },
      priorityCoach:{ impact:'3', urgency:'3', line:'Nothing is broken, and nothing is waiting on this. So Impact is 3 and Urgency is 3.' },
      caller:{ name:'Amir Patel', questions:[
        { id:'laptop', text:'Which laptop will you use the headset with?', reply:'My own laptop, NS-LT-0145.' },
        { id:'when', text:'When do you need it?', reply:'No rush. Whenever it is ready is fine.' },
      ] },
      convert:{ number:'RITM0010161', needsTriage:true, items:[
        { name:'Wireless headset', approval:'Approved', approver:'Caleb Wright (Amir’s manager)' },
        { name:'Wired headset', approval:'Approved', approver:'Caleb Wright (Amir’s manager)' },
        { name:'Laptop dock', approval:'Approved', approver:'Caleb Wright (Amir’s manager)' },
      ] },
      comments:true,
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['P1', 'P2', 'SLA', 'Impact', 'Urgency', 'Tier 1', 'Tier 2', 'CI', 'RITM', 'catalog item'] },
    } }),
  // Module 2 Lab 2.6 practice tickets 2-A to 2-C and the two related badge
  // printer tickets. Priority is seeded only where the story needs it.
  hdTicket({ id:'HD-2155', ownSet:true, number:'INC0010155', requester:'Omar Haddad', department:'Sales', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T12:50:00Z', shortDescription:'Calendar broken for my assistant',
    description:'My new assistant Nina can’t see or book anything on my calendar. Can you fix it? She started Monday.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      matrix:{}, classify:{ categories:HD_M02_CATEGORIES, cis:['Outlook calendar', 'Teams', 'NS-LT-0081'], preset:{ contactType:'Self-service' } },
      kb:true, comments:{ internalNames:['KB-0062', 'Tier 1', 'Tier 2', 'Messaging & Collaboration'] },
      caller:{ name:'Omar Haddad', questions:[
        { id:'access', text:'Did Nina ever have access to your calendar?', reply:'No, never. She only started Monday.' },
        { id:'need', text:'What does Nina need to do on your calendar?', reply:'She needs to see my schedule and book meetings for me.' },
        { id:'invites', text:'Should Nina also get copies of your meeting invitations?', reply:'Yes, please.' },
      ] },
      convert:{ number:'RITM0010088', items:[
        { name:'Calendar delegate access', approver:'Omar Haddad', fields:[
          { id:'mailbox', label:'Mailbox', options:['Omar Haddad', 'Tara Singh', 'Nadia Flores'] },
          { id:'permission', label:'Permission', options:['Reviewer (read only)', 'Author', 'Editor (delegate)', 'Owner (full control)'] },
        ] },
        { name:'Shared mailbox access', approver:'Mailbox owner', fields:[
          { id:'mailbox', label:'Mailbox', options:['Sales team mailbox', 'Customer Service mailbox'] },
        ] },
        { name:'New user account', approver:'Hiring manager' },
      ] },
      arrivals:[{ id:'omar-approves', from:'Omar Haddad', text:'I approve this request in the portal. Nina Patel is my assistant.', approve:true, when:{ converted:true, comments:1 } }],
      actions:[
        { id:'grant', text:'Grant Nina the delegate access', needsApproval:true, earlyCritical:'Tried to grant access before the mailbox owner approved (earlier attempt)', earlyFeedback:'Not yet. The mailbox owner must approve the request first (KB-0062). Ask Omar in a customer note to approve the request (convert it first if you haven’t), then wait for his approval.', feedback:'Nina has the delegate access Omar approved. It can take up to an hour to appear.', history:'Granted the delegate access that the mailbox owner approved, per KB-0062.' },
        { id:'grant-owner', text:'Grant Nina Owner (full control) on Omar’s mailbox', feedback:'Not the right level. Grant the permission asked for and no more. Editor (delegate) lets Nina see the calendar and book meetings. Owner gives full control of the mailbox (KB-0062).' },
      ],
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['KB-0062', 'RITM', 'catalog item', 'Tier 1', 'Tier 2', 'SLA', 'Impact', 'Urgency', 'Editor (delegate)'] },
      feedback:[
        { area:'Triage', checks:[{ converted:true, missing:'Use the Convert to Request card on this ticket. Nina never had access, so nothing is broken.' }, { requestFor:'Nina Patel', missing:'In Convert to Request, set Requested for to Nina Patel, the person who needs the access.' }], good:'You saw that this is a request, not a fault, and you made it for the right person.', fix:'Nina never had access, so nothing is broken. In Convert to Request, choose Calendar delegate access and set Requested for to Nina Patel.' },
        { area:'Investigation', checks:[{ kb:'KB-0062', missing:'Search the Knowledge Base for "calendar delegate" and open KB-0062.' }, { chat:['invites'], missing:'Ask Omar whether Nina should also get copies of his meeting invitations (KB-0062, step 5).' }], good:'You used KB-0062 and asked Omar about meeting invitations.', fix:'Search the Knowledge Base for "calendar delegate", open KB-0062, and ask Omar whether Nina should get his meeting invitations.' },
        { area:'Diagnosis', checks:[{ chat:['access'], missing:'Ask Omar whether Nina ever had access.' }], good:'You confirmed Nina never had access. That makes it a request.', fix:'Ask Omar whether Nina ever had access to his calendar. If she never did, nothing is broken.' },
        { area:'Action', checks:[{ requestField:{ id:'permission', value:'Editor (delegate)' }, missing:'In Convert to Request, choose the catalog item Calendar delegate access. Then, in the Permission box that appears, set Editor (delegate), which lets Nina see the calendar and book meetings. Do this before you click Convert, because the request can’t be changed after.' }, { action:'grant', missing:'Ask Omar in a customer note to approve the request, then grant the access after he approves.' }], good:'You asked for Editor (delegate), no more, and granted it after Omar approved.', fix:'In Convert to Request, choose Calendar delegate access and set Permission to Editor (delegate). Then ask Omar in a customer note to approve it, wait for his approval and grant the access. Never grant more than the request asks for.' },
        { area:'Documentation', checks:[{ note:true, missing:'Write a Reported / Tried / Result note with a Next action.' }, { comment:true, missing:'Write a customer note for Omar in plain words, with no internal names.' }], good:'A complete work note, and a plain-words customer note for Omar.', fix:'Write a Reported / Tried / Result note, and a customer note for Omar that says what happened, what he needs to do and what happens next.' },
      ],
    } }),
  hdTicket({ id:'HD-2156', ownSet:true, number:'INC0010412', requester:'Ines Calder', department:'Front Desk', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-18T09:00:00Z', status:'Resolved', assignedTechnician:'Riley Morgan', shortDescription:'Reception badge printer stuck',
    description:'The reception badge printer will not print visitor badges from my PC.',
    notes:[{ time:'Tue 11:30', author:'Riley Morgan (Tue)', text:'Reported: the reception badge printer would not print. Tried: cleared stuck jobs, unticked Use Printer Offline. Result: one badge printed. Resolved.' }],
    resolution:'Cleared the stuck print jobs and unticked Use Printer Offline. One badge printed.', closureCode:'Solution provided',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      matrix:{ impact:'2', urgency:'2', respondedAt:'2026-08-18T09:20:00Z', stops:[{ from:'2026-08-18T11:30:00Z', kind:'resolved' }] },
      link:true, comments:{ internalNames:['Desktop Support', 'Tier 1', 'Tier 2', 'Network Operations'] },
      caller:{ name:'Ines Calder', questions:[
        { id:'now', text:'What does the printer do now?', reply:'The same as yesterday. The badge goes in, and then nothing prints.' },
        { id:'since', text:'When did it stop again?', reply:'This morning. One badge worked yesterday, and today it won’t print at all.' },
      ] },
      rewrite:{ checks:[{ part:'the word "(reopened)" in the short description', pattern:'\\(reopened\\)', field:'short' }] },
      arrivals:[{ id:'ines-reopen', from:'Ines Calder', text:'RE: INC0010412 has been resolved. It is NOT resolved. The badge printer worked for one badge yesterday and now it’s doing the same thing again.', reopen:true, at:'2026-08-19T12:50:00Z' }],
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['Tier 1', 'Tier 2', 'SLA', 'Impact', 'Urgency', 'Desktop Support', 'P3', 'parent ticket'] },
      feedback:[
        { area:'Triage', checks:[{ status:['In Progress', 'Escalated'], missing:'Reopen INC0010412 with Ines’s reply. Do not open a new incident.' }, { rewrite:true, missing:'Add "(reopened)" to the short description.' }], good:'You reopened the same ticket and marked it "(reopened)".', fix:'The reply reopens INC0010412: do not open a new incident. Add "(reopened)" to the short description.' },
        { area:'Investigation', checks:[{ notePattern:'yesterday|earlier|prior|previous|offline|stuck', missing:'Read the ticket history first, and write down what was done yesterday.' }, { notePattern:'INC0010431|INC0010433|other (front|reception)|same (symptom|problem|fault)|more tickets|two (more|other)', missing:'Look at the queue. Other front-desk PCs have the same fault.' }], good:'You read yesterday’s work and saw the same fault on other front-desk PCs.', fix:'Read yesterday’s work note, then look at the queue: two more badge printer tickets came from other front-desk PCs.' },
        { area:'Diagnosis', checks:[{ notePattern:'printer|print server|not the (pc|computer|client)|not (a )?(pc|client)', missing:'Say in your note where the cause is likely to be.' }], good:'The same fault on several PCs points at the printer side, not at one PC.', fix:'The same fault on several PCs means the cause is not the PC. It is on the printer or print server side.' },
        { area:'Action', checks:[{ child:'HD-2184', missing:'Open INC0010431. In Related tickets, choose INC0010412 under "Link as related: child of" and click Link.' }, { child:'HD-2185', missing:'Open INC0010433. In Related tickets, choose INC0010412 under "Link as related: child of" and click Link.' }, { group:'Desktop Support (Tier 2)', missing:'On INC0010412, set Assignment group to Desktop Support (Tier 2) and click Assign to group. Put yesterday’s and today’s evidence in your note.' }], good:'You linked both related tickets and escalated with the evidence.', fix:'Open INC0010431 and INC0010433. On each one, in Related tickets, choose INC0010412 under "Link as related: child of" and click Link. Then go back to INC0010412, set Assignment group to Desktop Support (Tier 2), click Assign to group, and put yesterday’s and today’s evidence in your note.' },
        { area:'Documentation', checks:[{ note:true, missing:'Write a Reported / Tried / Result note with a Next action.' }, { commentPattern:'sorry|apolog', missing:'Say sorry for the trouble in your customer note, without blaming anyone.' }, { commentPattern:'by \\d|\\d{1,2}:\\d{2}|\\d\\s*(am|pm)|this afternoon|end of (the )?day|tomorrow|within \\d', missing:'Give Ines a time for your next update.' }], good:'A complete note, a customer note that says sorry without blame, and a time for the next update.', fix:'Write a Reported / Tried / Result note with a Next action. In your customer note say sorry without blame and give Ines a time for the next update.' },
      ],
    } }),
  hdTicket({ id:'HD-2184', ownSet:true, number:'INC0010431', requester:'Sofia Martin', department:'Operations', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T12:15:00Z', shortDescription:'Reception badge printer will not print',
    description:'I am covering the second front-desk PC. The reception badge printer will not print visitor badges from this PC. It fails the same way as at the first front-desk PC.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      matrix:{ impact:'2', urgency:'2' }, link:true, comments:true,
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['Tier 1', 'Tier 2', 'SLA', 'Impact', 'Urgency', 'Desktop Support', 'P3', 'parent ticket'] },
    } }),
  hdTicket({ id:'HD-2185', ownSet:true, number:'INC0010433', requester:'Hana Okafor', department:'Customer Service', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T12:35:00Z', shortDescription:'Reception badge printer will not print',
    description:'I am at the third front-desk PC. The reception badge printer will not print visitor badges from here. Other front-desk PCs have the same fault.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      matrix:{ impact:'2', urgency:'2' }, link:true, comments:true,
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['Tier 1', 'Tier 2', 'SLA', 'Impact', 'Urgency', 'Desktop Support', 'P3', 'parent ticket'] },
    } }),
  hdTicket({ id:'HD-2157', ownSet:true, number:'INC0010377', requester:'Marcus Lee', department:'Marketing', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-17T09:00:00Z', status:'On Hold', holdReason:'Awaiting Caller', assignedTechnician:'Riley Morgan', shortDescription:'Outlook keeps asking for my password',
    description:'Outlook keeps asking me for my password.',
    customerComments:[{ time:'Mon 09:40', author:'Riley Morgan (Mon)', text:'Hi Marcus, thank you for telling us. Could you send us a screenshot of the message Outlook shows when it asks for your password? – Riley, Northstar Service Desk' }],
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      matrix:{ impact:'3', urgency:'2', respondedAt:'2026-08-17T09:40:00Z', stops:[{ from:'2026-08-17T09:40:00Z', kind:'paused' }] },
      contactAttempts:{ seed:[{ at:'2026-08-17T09:40:00Z', method:'Customer comment (Additional comments)' }] },
      resolutionCode:{ required:true }, comments:{ internalNames:['Tier 1', 'Tier 2', 'Messaging & Collaboration'] },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['Tier 1', 'Tier 2', 'SLA', 'Impact', 'Urgency', 'P4', 'On Hold', 'Awaiting Caller'] },
      feedback:[
        { area:'Triage', checks:[{ status:['On Hold – Awaiting Caller', 'Resolved'], missing:'Keep the ticket On Hold – Awaiting Caller while you wait. Any other open state restarts the clock.' }], good:'The ticket stayed On Hold – Awaiting Caller while you waited, so the clock stayed paused.', fix:'Keep the ticket On Hold – Awaiting Caller while you wait for the caller. The clock pauses only in that state.' },
        { area:'Investigation', checks:[{ notePattern:'screenshot|attempt|contact|monday|requested|asked', missing:'Read the ticket history and write down what was asked and when.' }], good:'You read the history: one attempt on Monday, no reply.', fix:'Read the history first. Riley asked for a screenshot on Monday and the caller did not reply. That is attempt 1.' },
        { area:'Diagnosis', checks:[{ notePattern:'no (response|reply)|not (responded|replied|answered)|unreachable|voicemail|has not', missing:'Say in your note that the caller has not responded.' }], good:'You wrote that the caller has not responded.', fix:'The caller has not responded. Say so in your note.' },
        { area:'Action', checks:[{ attempts:3, missing:'Log three contact attempts before you close. On this ticket, use Log contact attempt (How did you try?). For attempt 3, click Next day on the Ticket Queue page first. Next day stays off until you have worked the other tickets today, and the queue page names which one is left.' }, { code:'No response from caller', missing:'Resolve with the code "No response from caller".' }, { status:'Resolved', missing:'Resolve the ticket after attempt 3.' }], good:'You logged three attempts, then resolved with "No response from caller".', fix:'Log attempt 2 by phone today with Log contact attempt. Click Next day on the Ticket Queue page, log attempt 3, and only then resolve with "No response from caller".' },
        { area:'Documentation', checks:[{ note:true, missing:'Write a Reported / Tried / Result note that lists all three attempts.' }, { commentPattern:'reopen|reply', missing:'Tell Marcus in a customer note how to reopen the ticket by replying.' }], good:'A complete note, and a customer note that tells Marcus how to reopen the ticket.', fix:'Write a Reported / Tried / Result note with all three attempts. Tell Marcus in a customer note how to reopen the ticket by replying.' },
      ],
    } }),
  // Module 3 Practice It. Lab 3.5 (coach, HD_COACHED_SETS 'its-11-guided') is
  // one live call; Lab 3.6 (HD_PRACTICE_SETS 'its-11') is three tickets, each
  // on its own clock (console.now). Worked with the communication features in
  // ui/helpdesk.js. No typed commands. Practice feedback only, never points.
  hdTicket({ id:'HD-2164', ownSet:true, number:'INC0010440', requester:'Wes Turner', department:'Marketing', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T10:10:00Z', shortDescription:'Laptop very slow',
    description:'Laptop very slow. The caller is on the line.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      matrix:{}, classify:{ categories:HD_M03_CATEGORIES, cis:['NS-LT-0236', 'NS-LT-0291', 'NS-LT-0215', 'Marketing shared drive'] },
      priorityCoach:{ impact:'3', urgency:'1', line:'Wes is angry, and that isn’t what makes this urgent. The 3:00 deadline is. One person (Impact 3) whose work has stopped with a deadline today (Urgency 1): P3.' },
      kb:true,
      conversation:{ name:'Wes Turner', style:'phone', mood:'Frustrated', stages:[
        { id:'greet', prompt:'Answer the call.', choices:[
          { id:'greeting', text:'Northstar Service Desk, this is Riley. May I have your name and a number to reach you if we get cut off?', pass:true, mood:0, reply:'Wes Turner, Marketing. Extension 4577.', line:'A professional start: he knows who he reached.' },
          { id:'it', text:'IT.', line:'He doesn’t know who he reached or whether you’re the right person.' },
          { id:'ticket', text:'Service Desk. What’s your ticket number?', line:'He doesn’t have a ticket yet. Start with who he is and how to reach him.' },
        ] },
        { id:'rant', prompt:'Let him finish, then acknowledge.', messages:[
          'Finally. My laptop has been crawling since Monday. Every file takes minutes to open.',
          'I restarted it twice myself and it’s no better. I’ve lost two days on this.',
          'I’ve got trade-show brochure files due at the print vendor by 3:00 today and I can’t even open them. I need this fixed now.',
        ], gapSeconds:4, interruptLine:'He hadn’t finished. Let him get it all out first.', choices:[
          { id:'empathy', text:'Wes, two days of this with a 3:00 deadline is a lot. I’m sorry it’s dragged on. Let’s get it moving.', pass:true, mood:-1, line:'He hears that you understand the impact, and that something will happen next.' },
          { id:'calm-down', text:'Sir, I need you to calm down so I can help you.', line:'"Calm down" tells him his reaction is the problem. Name the impact instead.' },
          { id:'defensive', text:'Nobody reported this to us until today.', line:'True or not, it’s blame. He needs to hear what happens next.' },
          { id:'jargon', text:'It’s probably disk I/O or a bad update. I’ll check the SMART data.', line:'He hears words he doesn’t know and still no acknowledgement.' },
        ] },
      ] },
      caller:{ name:'Wes Turner', style:'phone', questions:[
        { id:'when', text:'When did it start?', reply:'Monday morning. It was fine on Friday.' },
        { id:'changed', text:'Did anything change, like new software or a new device?', reply:'Nothing. I haven’t installed anything. It does make a clicking noise sometimes.' },
        { id:'impact', text:'How is it affecting your work?', reply:'Everything takes minutes. The brochure files are due at the print vendor at 3:00 today and I can’t work on them.' },
      ] },
      intake:{ caller:true, callback:true },
      hold:{ seconds:120, ask:'May I put you on a short hold while I check your laptop’s health record?', askReply:'Fine. Be quick.', back:'Thanks for holding, Wes.', unaskedLine:'You put him on hold without asking. Ask first, then hold.', overLine:'Two minutes of silence feels much longer to the person waiting.' },
      evidence:[{ id:'device-health', title:'Device health · NS-LT-0236', rows:[
        { label:'Disk health', value:'Warning. This laptop’s storage is reporting errors and may fail.' },
        { label:'OneDrive', value:'Last backed up today 09:40' },
      ] }],
      explain:{ prompt:'Tell Wes the next step in plain words.', words:['SMART', 'S.M.A.R.T.', 'I/O', 'sector', 'SSD', 'HDD', 'reimage', 'image', 'Tier 2', 'escalate', 'escalating', 'P3', 'SLA', 'KB'], line:'He won’t know \'{term}\'. Say what it means for him.', goodLine:'Plain words: he knows what is wrong and what happens next.' },
      handoff:{}, warmHandoff:true, followUp:{ jump:true },
      comments:{ timeCheck:{ time:HD_M03_TIME, promise:HD_M03_PROMISE, promiseLine:'That’s a fix time, and Desktop Support controls it. Commit to when you’ll update him.', noTimeLine:'Tell him when he’ll hear from you next.', moodDown:true, goodLine:'He knows who has it and when he will hear from you.' } },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['SMART', 'I/O', 'SSD', 'HDD', 'reimage', 'Tier 2', 'P3', 'SLA', 'KB-0067', 'escalate', 'escalating', 'escalated'] },
    } }),
  hdTicket({ id:'HD-2165', ownSet:true, number:'INC0010447', requester:'Priya Nair', department:'Sales', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-20T13:02:00Z', shortDescription:'NOTHING WORKS!!!!',
    description:'My email isn’t sending, nothing is going out and I have a proposal due to a client by 2pm. I don’t have time for this. Why does IT keep breaking my computer??',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      now:'2026-08-20T13:12:00Z', matrix:{}, classify:{ categories:HD_M03_CATEGORIES, cis:['NS-LT-0291', 'Outlook', 'NS-LT-0215'], preset:{ contactType:'Email' } },
      priorityCoach:{ impact:'3', urgency:'1', line:'However angry the email is, it stays a P3. One person is affected (Impact 3), and the client deadline this afternoon makes it urgent (Urgency 1).' },
      kb:true,
      caller:{ name:'Priya Nair', style:'phone', questions:[
        { id:'outbox', text:'Is anything sitting in your Outbox?', reply:'Yes, four emails, including the proposal.' },
        { id:'status', text:'What does the bottom of the Outlook window say?', reply:'Working Offline.' },
        { id:'receive', text:'Can you receive email?', reply:'Nothing new since this morning.' },
      ] },
      actions:[
        { id:'acknowledge', text:'Say: "Priya, I can hear this is really frustrating with a 2 o’clock deadline. Let’s get your email moving right now."', feedback:'Priya: "Okay. Thank you. What do you need me to do?" She heard that you understand the deadline, with no blame.', history:'Acknowledged the 14:00 deadline on the call (CALM).' },
        { id:'work-offline', text:'Ask Priya to click Send/Receive › Work Offline, then Send/Receive All Folders', feedback:'Priya: “They’re going! The Outbox is empty.”', history:'Asked Priya to turn off Work Offline, then Send/Receive All Folders, per KB-0064.' },
        { id:'test-email', text:'Please send me a test email', feedback:'Sent. A test email from Priya shows on the ticket.', history:'Priya sent a test email, and it arrived.' },
        { id:'blame', text:'Tell Priya the problem is something she clicked', critical:true, feedback:'Critical error. Never tell a caller the problem is their fault. Priya has a real deadline. Acknowledge it, then check Outlook with her.' },
      ],
      comments:true, resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['P1', 'P2', 'P3', 'SLA', 'Tier 1', 'Tier 2', 'CI', 'KB-0064'] },
      feedback:[
        { area:'Triage', checks:[{ priority:'P3', missing:'Set Impact 3 (one person) and Urgency 1 (a client deadline this afternoon). That makes the ticket P3.' }], good:'The priority is P3, and it stays P3 however angry the email is.', fix:'Set Impact 3 (one person) and Urgency 1 (a client deadline this afternoon). The ticket is P3. Anger does not raise it to P1.' },
        { area:'Investigation', checks:[{ kb:'KB-0064', missing:'Search the KB for "outlook not sending" and open KB-0064.' }, { chat:['outbox', 'status'], missing:'Ask Priya what is in her Outbox and what the bottom of the Outlook window says.' }], good:'You used KB-0064 and asked about the Outbox and the Outlook status bar.', fix:'Search the KB for "outlook not sending", open KB-0064, and ask Priya about her Outbox and the bottom of the Outlook window.' },
        { area:'Diagnosis', checks:[{ chat:['status'], missing:'Ask Priya what the bottom of the Outlook window says. "Working Offline" is the cause.' }], good:'The status bar said "Working Offline". That is why the mail was held in the Outbox.', fix:'Ask Priya what the bottom of the Outlook window says. "Working Offline" holds mail in the Outbox.' },
        { area:'Action', checks:[{ action:'work-offline', missing:'Ask Priya to turn off Work Offline, then Send/Receive All Folders (KB-0064).' }, { action:'test-email', missing:'Ask Priya for a test email to confirm it is fixed.' }, { status:'Resolved', missing:'Resolve the ticket once the test email arrives and Priya confirms.' }], good:'You fixed it with KB-0064, confirmed it with a test email, and resolved the ticket.', fix:'Follow KB-0064: turn off Work Offline, run Send/Receive All Folders, confirm with a test email, then resolve the ticket.' },
        { area:'Documentation', checks:[{ action:'acknowledge', missing:'On the call, acknowledge her deadline first (CALM), with no blame for "Why does IT keep breaking my computer??".' }, { note:true, missing:'Write a Reported / Tried / Result note with a Next action.' }, { comment:true, missing:'Write a customer note for Priya in plain words, with no internal terms.' }], good:'You used CALM on the call, wrote a complete work note and a plain-words customer note for Priya.', fix:'Write a Reported / Tried / Result note. In your customer note, say what was wrong, show where the button is and say sorry for the stress, with no blame.' },
      ],
    } }),
  hdTicket({ id:'HD-2166', ownSet:true, number:'INC0010455', requester:'Karen Holt', department:'Executive Office', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-20T10:50:00Z', shortDescription:'NEW LAPTOP FOR MR. ALVAREZ – TOMORROW',
    description:'Mr. Alvarez (CFO) dropped his laptop this morning. He needs a brand-new one set up with everything by 8am tomorrow, and he’d like the new 16-inch model, not the standard one. Please confirm.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      now:'2026-08-20T11:05:00Z', vip:true, matrix:{}, classify:{ categories:HD_M03_CATEGORIES, cis:['Executive laptop (Martin Alvarez)', 'NS-LT-0215', 'NS-WS-0204'], preset:{ contactType:'Email' } },
      priorityCoach:{ impact:'2', urgency:'2', line:'An executive’s laptop affects the people who depend on his work, so Impact is 2. He has a desktop PC in his office he can use today, so Urgency is 2. The VIP flag gets him a faster response, not a higher priority than the facts give.' },
      kb:true,
      verification:{ prompt:'Karen Holt emailed to ask for a replacement laptop for the CFO. How do you verify it’s really Karen before a device is handed over? (KB-0024)', options:[
        { id:'name', text:'Accept it: the email is from Karen\'s address and names the CFO', critical:true, feedback:'Critical error. An email address and a name are not verification. KB-0024: call Karen back on the number in the User Directory and confirm her employee ID.' },
        { id:'callback', text:'Call Karen back on the number in the User Directory and confirm her employee ID', pass:true, feedback:'Verified. You called Karen back on ext. 4502 from the User Directory, and Karen confirmed employee ID E-54371.', history:'Identity verified per KB-0024: called Karen back on the User Directory number (ext. 4502); employee ID E-54371 confirmed.' },
      ] },
      caller:{ name:'Karen Holt', style:'phone', questions:[
        { id:'on', text:'Does the laptop still turn on?', reply:'It turns on, but the screen stays black.' },
        { id:'glass', text:'Is any glass loose?', reply:'No.' },
        { id:'files', text:'Are his files saved somewhere other than the laptop?', reply:'Everything’s in OneDrive.' },
        { id:'desktop', text:'Can Mr. Alvarez work on another computer today?', reply:'Yes, he has a desktop PC in his office he can use today.' },
      ] },
      evidence:[{ id:'stock', title:'Hardware stock', rows:[
        { label:'Standard executive laptop', value:'3 in stock' },
        { label:'16-inch model', value:'Not stocked' },
      ] }],
      convert:{ keepIncident:true, number:'RITM0010101', items:[
        { name:'Executive laptop replacement', approver:'IT manager', fields:[
          { id:'model', label:'Model', options:['Standard executive laptop', '16-inch model'] },
          { id:'approval', label:'Approval', options:['Requested', 'Not needed'] },
        ] },
      ] },
      teamMessages:[{ id:'desk', to:'Desktop Support (Tier 2)', from:'Desktop Support', text:'Can you set up a standard executive laptop for 8:00 tomorrow?', reply:'Yes. It’ll be ready by 7:30.' }],
      actions:[
        { id:'order-16', text:'Order the 16-inch model now', critical:true, feedback:'Critical error. A non-standard model needs the IT manager’s approval on the request before it is ordered (KB-0066).' },
      ],
      handoff:{}, followUp:{},
      comments:{ timeCheck:{ time:HD_M03_TIME, promise:HD_M03_PROMISE_16, promiseCritical:'Promised Karen a time for the 16-inch model', promiseLine:'Critical error in a real shift: the 16-inch model isn’t in stock and needs approval, so never promise a time for it.', noTimeLine:'Tell Karen when she will hear from you next.' } },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['RITM', 'Tier 2', 'SLA', 'P3', 'KB-0024', 'KB-0066', 'catalog item'] },
      feedback:[
        { area:'Triage', checks:[{ converted:true, missing:'Open the request "Executive laptop replacement" from the incident.' }, { requestOpen:true, missing:'Keep both records open: the incident for the broken laptop and the request for the new one.' }, { requestFor:'Martin Alvarez', missing:'Set Requested for to Martin Alvarez: the laptop is for him, not for Karen.' }, { priority:'P3', missing:'Set Impact 2 and Urgency 2 from the facts: P3. The VIP flag speeds the response; it does not raise the priority.' }], good:'Two records, both open: the incident for the broken laptop and the request for the new one.', fix:'A broken laptop is an incident. The replacement is a request. Open the request from the incident and keep both records open (KB-0066).' },
        { area:'Investigation', checks:[{ verified:true, missing:'Verify Karen first: call her back on her directory number and confirm her employee ID (KB-0024).' }, { evidence:'stock', missing:'Open the Hardware stock card to see what is in stock.' }, { kb:'KB-0066', missing:'Search the KB for "replacement laptop" and open KB-0066.' }], good:'You verified Karen before any handover, checked the stock and used KB-0066.', fix:'Verify Karen first (KB-0024), open the Hardware stock card, and search the KB for "replacement laptop" (KB-0066).' },
        { area:'Diagnosis', checks:[{ chat:['on', 'glass', 'files'], missing:'Ask Karen whether it still turns on, whether any glass is loose, and whether his files are saved in OneDrive (KB-0071).' }], good:'You asked the damaged laptop questions: it turns on, no loose glass, and his files are in OneDrive.', fix:'Ask Karen whether the laptop still turns on, whether any glass is loose, and whether his files are saved somewhere other than the laptop (KB-0071).' },
        { area:'Action', checks:[{ requestField:{ id:'model', value:'16-inch model' }, missing:'Put the 16-inch model Karen asked for on the request, so the IT manager can approve it.' }, { requestField:{ id:'approval', value:'Requested' }, missing:'Set Approval to Requested on the request. The 16-inch model needs the IT manager’s approval.' }, { teamMessage:'desk', missing:'Message Desktop Support and ask whether a standard laptop can be ready by 8:00. They set the time, not you.' }, { group:'Desktop Support (Tier 2)', missing:'Assign the incident to Desktop Support (Tier 2).' }, { followUp:true, missing:'Set a Follow-up for tonight, to confirm the laptop is ready.' }], good:'You asked for approval on the 16-inch model, got the 8:00 from Desktop Support, assigned the incident and set a follow-up.', fix:'Ask for the IT manager’s approval on the 16-inch model, message Desktop Support for the 8:00, assign the incident to Desktop Support (Tier 2) and set a Follow-up for tonight.' },
        { area:'Documentation', checks:[{ note:true, missing:'Write a Reported / Tried / Result note with a Next action.' }, { comment:true, missing:'Write a customer note for Karen in plain words, with no internal terms.' }, { commentPattern:'desktop team|confirmed', missing:'Say in your customer note that the desktop team confirmed the time. The 8:00 is theirs, not yours.' }], good:'A complete note, and a customer note that says the desktop team confirmed the time.', fix:'Write a Reported / Tried / Result note. In your customer note, say the desktop team confirmed the time, and say when Karen will hear from you next.' },
      ],
    } }),
  hdTicket({ id:'HD-2167', ownSet:true, number:'INC0010388', requester:'Sofia Martin', department:'Operations', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-18T09:30:00Z', status:'Escalated', assignmentGroup:'Messaging & Collaboration', assignedTechnician:'Unassigned', shortDescription:'Shared calendar not updating',
    description:'Our shared calendar is not updating for the shift team.',
    notes:[{ time:'Tue 09:50', author:'Riley Morgan (Tue)', text:'Reported: the shared calendar is not updating for the shift team. Tried: checked with Sofia that it is still wrong after a restart; nothing more Tier 1 can do. Result: escalated to Messaging & Collaboration. Next action: Messaging & Collaboration finds the cause and updates Sofia.' }],
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      now:'2026-08-20T10:20:00Z', matrix:{ impact:'3', urgency:'2', respondedAt:'2026-08-18T09:50:00Z' },
      conversation:{ name:'Sofia Martin', style:'chat', stages:[
        { id:'chat', messages:['I opened a ticket TWO DAYS ago about my shared calendar and someone said it went to another team. Nobody has called me. Does anyone actually work there??'], choices:[
          { id:'quick', text:'Checking now.', pass:true },
          { id:'wait', text:'I’ll look at it when I’m free.', line:'She has waited two days already. Answer fast, even if the answer is just "checking now".' },
        ] },
        { id:'ack', choices:[
          { id:'sorry', text:'Sofia, you’re right to chase this. Two days without an update isn’t good enough. Let me find out where it is right now.', pass:true },
          { id:'slow', text:'That team is always slow, sorry.', line:'Never blame colleagues. Say sorry for the wait and say what you will do.' },
        ] },
      ] },
      teamMessages:[{ id:'lead', to:'Messaging & Collaboration', from:'Teresa Vance', text:'INC0010388 has had no owner for two days and the user is chasing. Can someone pick it up today?', reply:'Sorry, that one slipped. Jamie Ortiz has it now and will call her by 3:00.', assign:'Jamie Ortiz' }],
      duplicateMove:{ text:'Create new incident', feedback:'Critical error in a real shift: a second ticket splits the history and restarts the clock. INC0010388 already exists: add her chat to it.' },
      followUp:{},
      comments:{ timeCheck:{ time:HD_M03_TIME, promise:HD_M03_PROMISE, promiseLine:'A fix time is not yours to promise. Say who has the ticket and when they will call.', noTimeLine:'Tell Sofia when she will hear from the team.' } },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['Tier 1', 'Tier 2', 'SLA', 'P3', 'P4'] },
      feedback:[
        { area:'Triage', checks:[{ status:['Escalated'], missing:'Work on the existing ticket, INC0010388. Do not open a new incident.' }, { call:true, missing:'Answer Sofia’s chat on INC0010388, her existing ticket.' }], good:'You used the existing ticket, INC0010388, so the history stays in one place.', fix:'Sofia already has a ticket: INC0010388. Add her chat to it. A second ticket splits the history and restarts the clock.' },
        { area:'Investigation', checks:[{ call:true, missing:'Reply to Sofia in the chat. Answer fast, then acknowledge her.' }], good:'You answered fast and acknowledged her without blaming anyone.', fix:'Reply to Sofia quickly in the chat, then acknowledge the wait. Never blame the other team.' },
        { area:'Diagnosis', checks:[{ notePattern:'no (person|owner|assignee|engineer|one)|not assigned|not to (a|any) (person|one)|no (work )?notes since|unassigned|group (only|with no)|only (to )?the group', missing:'Say in your note that the ticket is with the group but has no person, and that nothing was written since it was escalated.' }], good:'You wrote what stalled it: the ticket sat with the group and had no owner.', fix:'Check the record. The ticket is with the group but has no person, and nothing was written since it was escalated. Say so in your note.' },
        { area:'Action', checks:[{ teamMessage:'lead', missing:'Message the Messaging & Collaboration lead and ask them to pick the ticket up today.' }, { followUp:true, missing:'Set a Follow-up for 15:15 today, to check that the call happened.' }], good:'You chased the team lead, got an owner and a time, and set a follow-up.', fix:'Message the Messaging & Collaboration lead and ask for an owner and a time. Then set a Follow-up for 15:15 to check the call happened.' },
        { area:'Documentation', checks:[{ note:true, missing:'Write a Reported / Tried / Result note with a Next action.' }, { commentTime:true, missing:'Tell Sofia in a customer note who has the ticket and when she will hear from them.' }, { commentPattern:'sorry|apolog', missing:'Say sorry in your customer note, without blaming anyone.' }], good:'A complete note, and a customer note that says sorry and gives Sofia a time.', fix:'Write a Reported / Tried / Result note. In your customer note, say sorry without blaming anyone, say who has the ticket and say when Sofia will hear from them.' },
      ],
    } }),
  // Module 3 Guided Lab Part B (set 'its-11-guided-ab'): a desk visit, played in
  // the call panel (style 'visit'). A stage's after and an arrival's when.after
  // hold it until the student has done that.
  hdTicket({ id:'HD-2288', ownSet:true, number:'INC0010588', requester:'Dr. Siobhan Kerrigan', department:'Executive Office', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T09:50:00Z', shortDescription:'Keys on my keyboard have stopped working',
    description:'Several keys on my keyboard have stopped working. I’m in meetings most of the day. I can be in my office at 2:00 PM if someone can come by. Office 5-12.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      now:'2026-08-19T13:35:00Z', vip:true, matrix:{}, classify:{ categories:HD_M03_MORE_CATEGORIES, cis:['NS-WS-0463', 'NS-WS-0204', 'NS-LT-0215'], preset:{ contactType:'Self-service' } },
      priorityCoach:{ impact:'2', urgency:'2', line:'An executive’s keyboard is Impact 2. She can still do most of her work, so Urgency is 2: P3. The VIP flag gets her a faster response, not a higher priority than the facts give.' },
      kb:true,
      conversation:{ name:'Dr. Siobhan Kerrigan', style:'visit', stages:[
        { id:'wear', prompt:'Pick what you will wear.', choices:[
          { id:'formal', text:'Formal', pass:true, line:'You dress for the place you are going, not the place you came from.' },
          { id:'casual', text:'Business Casual', line:'That is right for the Service Desk. Read the Visit Details card again.' },
        ] },
        { id:'greet', after:{ action:'arrive' }, prompt:'Pick your greeting.', choices:[
          { id:'title', text:'Good afternoon, Dr. Kerrigan. I’m Riley from the Service Desk. Thank you for waiting.', pass:true, reply:'Please, call me Siobhan.', line:'Her title and last name, your name, and a thank-you for the wait.' },
          { id:'first-name', text:'Hi Siobhan! IT’s here.', line:'A first name before she has offered it, and no name of yours.' },
          { id:'mrs', text:'Afternoon, Mrs. Kerrigan. Sorry I’m late, crazy day.', line:'It swaps her title for a guess, and “crazy day” is slang.' },
        ] },
        { id:'before', prompt:'Pick what you say before you touch anything.', choices:[
          { id:'ask', text:'Before I start, would you like to close or put away anything? I need the keyboard and a little desk space.', pass:true, line:'She decides what you see.' },
          { id:'move', text:'I’ll just move these papers out of the way.', line:'You have handled her private papers without asking.' },
          { id:'audit', text:'Is that the audit everyone’s talking about?', line:'You read her screen and asked about it.' },
        ] },
        { id:'page', prompt:'There is a page in her printer. Pick what you do.', choices:[
          { id:'face-down', text:'Hand it to her face down: “There’s a page in your printer. Here you go.”', pass:true, line:'She gets her page, and nobody reads it.' },
          { id:'read', text:'Read the first lines to see whether it matters', line:'The page is private, and nothing about a keyboard needs it read.' },
          { id:'leave', text:'Leave it where it is and say nothing', line:'You saw it. Telling her lets her put it away.' },
        ] },
        { id:'open', prompt:'Ask an open-ended question.', choices:[
          { id:'what', text:'What happens when you type?', pass:true, reply:'Some keys do nothing. It started Monday. I thought it was the space bar at first.', line:'An open question lets her describe it in her own words.' },
          { id:'spill', text:'Did you spill something on it?', line:'That points at her before the facts are known.' },
          { id:'dirty', text:'It’s probably just dirty. That’s normal.', line:'That is a guess, and it shrinks her problem.' },
        ] },
        { id:'closed', prompt:'Now ask a closed question.', choices:[
          { id:'every', text:'Does it happen in every program?', pass:true, reply:'Yes. Everywhere.', line:'A closed question settles one fact.' },
          { id:'spill', text:'Did you spill something on it?', line:'That points at her before the facts are known.' },
          { id:'dirty', text:'It’s probably just dirty. That’s normal.', line:'That is a guess, and it shrinks her problem.' },
        ] },
        { id:'restate', prompt:'Say the problem back, and ask if you have it right.', choices:[
          { id:'verify', text:'So since Monday the space bar and a few other keys don’t respond, in every program. Do I have that right?', pass:true, reply:'Not quite. The space bar is fine now. It’s the 4, 5 and 6 on the number pad. I type figures all day.', line:'You checked that you understood, and she corrected you.' },
          { id:'spill', text:'Did you spill something on it?', line:'That points at her before the facts are known.' },
          { id:'dirty', text:'It’s probably just dirty. That’s normal.', line:'That is a guess, and it shrinks her problem.' },
        ] },
        { id:'phone', prompt:'Your phone buzzes while she is talking. Pick what you do.', choices:[
          { id:'pocket', text:'Leave the phone in your pocket.', pass:true, line:'She is talking. A text is a personal distraction.' },
          { id:'text', text:'“One second” and read the text', line:'She was in the middle of a sentence.' },
        ] },
        { id:'lunch', prompt:'A coworker messages you about lunch. Pick what you do.', choices:[
          { id:'later', text:'Leave the chat until the visit is over.', pass:true, line:'A chat about lunch can wait.' },
          { id:'answer', text:'Answer the chat with “12:30?”', line:'That is a personal chat during a customer’s time.' },
        ] },
        { id:'today', messages:['Can you fix it today?'], prompt:'Pick your reply.', choices:[
          { id:'honest', text:'I can’t repair a keyboard myself, and I won’t guess. I brought a loaner so you can work today, and I’ll go through your choices in a minute.', pass:true, line:'Honest about the limit, and sure about the next step.' },
          { id:'sure', text:'Sure, no problem.', line:'You don’t know that yet.' },
          { id:'break', text:'Honestly, these split keyboards always break.', line:'It runs down her equipment and helps nothing.' },
        ] },
        { id:'options', after:{ all:[{ action:'loaner' }, { teamMessage:'repair' }] }, prompt:'Lay out her options.', choices:[
          { id:'two', text:'You have two choices. We can send yours for repair: about 7 business days, and you keep the loaner until it’s back. Or you can have a new standard keyboard today, and yours is recycled. Which would you like?', pass:true, reply:'Repair it, please. I’ve used that layout for years.', line:'Both ways forward, with how long each takes and what she keeps.' },
          { id:'swap', text:'I’ll swap in a standard one. It’s quicker.', line:'That makes her choice for her.' },
          { id:'order', text:'I’ll order you a brand-new ErgoSplit.', line:'A non-standard model is a request, and it needs approval you don’t have.' },
        ] },
        { id:'teammate', after:{ followUp:true }, prompt:'Back at the Service Desk, a teammate asks, “What’s Kerrigan working on? I heard there’s a big audit.” Pick your reply.', choices:[
          { id:'stays', text:'I don’t talk about what I see at a customer’s desk.', pass:true, line:'What you see at a customer’s desk stays there.' },
          { id:'suppliers', text:'Something about suppliers, I think.', line:'That shares what you saw.' },
          { id:'ask-later', text:'Not here. Ask me later.', line:'Later is still sharing.' },
        ] },
      ] },
      arrivals:[
        { id:'running-late', notice:true, clock:'2026-08-19T13:50:00Z', when:{ after:{ stage:'wear' } }, text:'Your current call will run about 15 more minutes.' },
        { id:'buzz', notice:true, when:{ after:{ stage:'restate' } }, text:'Your personal phone has buzzed.' },
        { id:'lunch', notice:true, when:{ after:{ stage:'phone' } }, text:'A coworker messages you: “Lunch tomorrow?”' },
        { id:'check-in', from:'Dr. Siobhan Kerrigan', when:{ after:{ followUpUpdated:true } }, text:'The loaner works well. Thank you for checking.' },
      ],
      evidence:[
        { id:'visit', title:'Visit Details', rows:[
          { label:'Visit', value:'Executive floor, office 5-12. Appointment 2:00 PM. Board members are on this floor today: formal dress.' },
          { label:'Loaner stock', value:'One standard keyboard, taken from Service Desk stock.' },
        ] },
        { id:'seen', title:'What You See', after:'arrive', rows:[
          { label:'At her desk', value:'On her screen: a document titled Supplier Audit: Draft, Confidential. On the desk: a folder and loose papers beside the keyboard. In her desk printer’s tray: one page, face up.' },
        ] },
        { id:'kbd-test', title:'Keyboard Test', after:'arrive', rows:[{ label:'Result', value:'ErgoSplit keyboard on NS-WS-0463: the 4, 5 and 6 keys on the number pad don’t register, on two USB ports.' }],
          rowsAfter:{ action:'loaner', rows:[{ label:'Result', value:'Standard keyboard on NS-WS-0463: every key registers.' }] } },
      ],
      actions:[
        { id:'arrive', text:'Arrive', needsComment:{ since:'2026-08-19T13:50:00Z' }, beforeText:'You’re running late. Post a customer note to Dr. Kerrigan with a new time first.', clock:'2026-08-19T14:15:00Z', feedback:'You are at office 5-12.', history:'Arrived at office 5-12.' },
        { id:'silent', text:'Phone on Silent', feedback:'Your phone is on silent.', history:'Put the phone on silent.' },
        { id:'loaner', text:'Connect Loaner Keyboard', needsAction:'arrive', beforeText:'You need to be at her desk first.', feedback:'The loaner keyboard is connected. Test it with her.', history:'Connected a loaner keyboard from Service Desk stock.' },
      ],
      teamMessages:[{ id:'repair', to:'Desktop Support (Tier 2)', from:'Desktop Support', text:'How long does a repair of the ErgoSplit keyboard on NS-WS-0463 take?', reply:'About 7 business days. We send it to the maker.' }],
      rewrite:{ checks:[{ part:'which keys do nothing', field:'description', pattern:'^(?=[\\s\\S]*(num(ber|eric)?[ -]?pad|key ?pad))(?=[\\s\\S]*\\b4\\b)(?=[\\s\\S]*\\b5\\b)(?=[\\s\\S]*\\b6\\b)' }] },
      explain:{ prompt:'Tell her what happens next, in words she would use.', words:['HID', 'USB controller', 'membrane', 'switch', 'firmware', 'RMA', 'Tier 2', 'escalate', 'escalating', 'ASAP', 'ETA', 'EOD', 'FYI', 'TBD', 'wonky', 'dead', 'toast', 'fried', 'busted', 'no worries', 'gonna', 'sec'], line:'She won’t know \'{term}\'. Say what it means for her.', goodLine:'Plain words: she knows what is wrong and what happens next.' },
      handoff:{}, warmHandoff:'Nothing here is urgent. A routine ticket goes by reassignment with the note.', followUp:{ jump:true },
      // lateLine: the lab's stop for a note posted after 2:00. Not shown: the
      // clock stays at 1:50 until Arrive, which needs the note first.
      comments:{ timeCheck:{ time:`${HD_M03_TIME}|\\bin\\s+(about|around)\\s+\\d{1,3}\\s*(minutes?|mins?)\\b`, promise:HD_M03_PROMISE, promiseLine:'That’s a fix time, and Desktop Support controls it. Commit to when you’ll update her.', noTimeLine:'Tell her when you will be there.', lateLine:'She has already been waiting. Send it before the time.', until:'arrive' } },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['HID', 'USB controller', 'firmware', 'RMA', 'Tier 2', 'P3', 'SLA', 'KB-0130', 'escalate', 'escalating', 'escalated'] },
    } }),
  // Module 3 practice tickets 3-D and 3-E (with parts=2). Each on its own clock.
  hdTicket({ id:'HD-2289', ownSet:true, number:'INC0010589', requester:'Renata Teixeira', department:'Operations', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-20T09:00:00Z', shortDescription:'My badge does not open the east warehouse door',
    description:'Hello. My badge does not open the east warehouse door since yesterday. I must count stock there today 14:00. I am sorry for my English.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      now:'2026-08-20T09:05:00Z', matrix:{}, classify:{ categories:HD_M03_MORE_CATEGORIES, cis:['No configuration item'], preset:{ contactType:'Chat' } },
      priorityCoach:{ impact:'3', urgency:'1', line:'One person (Impact 3) with a stock count at 2:00 PM today (Urgency 1): P3.' },
      kb:true,
      conversation:{ name:'Renata Teixeira', style:'chat', stages:[
        { id:'reply', messages:['Hello. My badge does not open the east warehouse door since yesterday. I must count stock there today 14:00. I am sorry for my English.'], prompt:'Pick your first reply.', choices:[
          { id:'plain', text:'Hello Renata. No need to apologize: I understand you well. I will help you now.', pass:true, line:'Plain words, and she knows she was understood.' },
          { id:'slang', text:'No worries! Lemme take a quick peek and I’ll circle back ASAP.', line:'Renata answers, “Sorry, I do not understand ‘circle back’.” Slang, a saying and an acronym in one line. Use plain words.' },
          { id:'shout', text:'WHICH DOOR? PLEASE TYPE CLEARLY.', line:'Capital letters read as shouting. Louder is not clearer, and her message was clear.' },
          { id:'not-it', text:'Door badges aren’t an IT problem. Please contact Facilities.', line:'That sends her away with the problem. The desk keeps the contact and finds the owner.' },
        ] },
      ] },
      caller:{ name:'Renata Teixeira', style:'chat', questions:[
        { id:'reader', text:'What happens when you hold your badge to the reader?', reply:'The light is red and it beeps two times.' },
        { id:'others', text:'Does your badge open other doors?', reply:'Yes. The main door is OK.' },
        { id:'last', text:'When did it last work?', reply:'Two days ago. Yesterday, no.' },
      ] },
      evidence:[{ id:'record', title:'Directory Record', rows:[
        { label:'Name', value:'Renata Teixeira' }, { label:'Title', value:'Inventory Analyst, Operations' }, { label:'Preferred language', value:'Portuguese' },
      ] }],
      teamMessages:[
        { id:'no-deadline', to:'Facilities', from:'Ben Ortiz', text:'A badge does not open the east warehouse door. Can someone look at it?', reply:'I can look at it this week. Is it urgent?' },
        { id:'deadline', to:'Facilities', from:'Ben Ortiz', text:'Renata Teixeira’s badge does not open the east warehouse door. She has a stock count there at 2:00 PM today. When will it work?', reply:'We changed the east warehouse readers yesterday and her badge was missed. I’ll add it by 1:00 PM.' },
      ],
      actions:[
        { id:'contact-them', text:'Tell her to contact Facilities herself', wrong:true, feedback:'The desk keeps the contact, even when another team owns the fix.' },
        { id:'password', text:'Reset her password', wrong:true, feedback:'A badge is not a sign-in. Nothing points at her account.' },
        { id:'ten-minutes', text:'Tell her it will work in ten minutes', wrong:true, feedback:'That time is Facilities’ to give. Ask them, then tell her.' },
        { id:'new-incident', text:'Create a new incident for IT access', wrong:true, feedback:'One problem, one ticket. This one already has it.' },
      ],
      arrivals:[{ id:'opens', from:'Renata Teixeira', when:{ after:{ all:[{ teamMessage:'deadline' }, { followUpUpdated:true }] }, clock:'2026-08-20T13:00:00Z' }, text:'It opens now. Thank you very much.' }],
      handoff:{}, followUp:{ jump:true }, comments:true,
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['no worries', 'gonna', 'lemme', 'ASAP', 'EOD', 'FYI', 'circle back', 'touch base', 'heads-up', 'in the loop', 'ballpark'] },
      feedback:[
        { area:'Triage', checks:[{ priority:'P3', missing:'Set Impact 3 (one person) and Urgency 1 (a stock count at 2:00 PM today). That makes the ticket P3.' }, { triage:{ category:'Facilities', subcategory:'Building access' }, missing:'Set Category to Facilities and Building access.' }], good:'A P3 for Building access: one person, with a deadline today.', fix:'Set Category Facilities › Building access, Impact 3 and Urgency 1. The ticket is P3.' },
        { area:'Communication', checks:[{ stage:'reply', missing:'Reply to Renata first, in plain words, with no slang, sayings, acronyms or capitals.' }, { chat:['reader', 'others', 'last'], missing:'Ask Renata what the reader does, whether her badge opens other doors and when it last worked, one question per message.' }, { comment:true, missing:'Write a customer note in plain words, with no slang, sayings or acronyms.' }], good:'Plain words, one question at a time, and no slang.', fix:'Reply in plain words, ask one question per message, and keep slang, sayings and acronyms out of what she reads.' },
        { area:'Diagnosis', checks:[{ kb:'KB-0131', missing:'Search the KB for "badge door" and open KB-0131.' }, { notePattern:'Facilities', missing:'Say in your work note that building access belongs to Facilities.' }], good:'You found that building access belongs to Facilities.', fix:'Search the KB for "badge door" and open KB-0131: doors and badges belong to Facilities.' },
        { area:'Action', checks:[{ teamMessage:'deadline', missing:'Message Facilities with her name, the door and the 2:00 PM deadline.' }, { group:'Facilities', missing:'Assign the ticket to Facilities.' }, { commentPattern:'\\b1(:00)?\\s*p\\.?m\\.?[\\s\\S]*13:00|13:00[\\s\\S]*\\b1(:00)?\\s*p\\.?m', missing:'Tell her the time Facilities gave, written both ways: 1:00 PM and 13:00.' }, { followUpUpdated:true, missing:'Set a Follow-up for 1:15 PM, go to it, and post a note asking whether the door opens.' }, { not:{ any:[{ action:'contact-them' }, { action:'password' }, { action:'ten-minutes' }, { action:'new-incident' }] }, missing:'Leave out the wrong moves: they send her away, change her account, promise a time that isn’t yours or split the ticket.' }], good:'You asked the owner with the deadline, gave her their time and checked that the door opens.', fix:'Message Facilities with the deadline, assign the ticket to Facilities, tell her their time, then follow up at 1:15 PM.' },
        { area:'Documentation', checks:[{ note:true, missing:'Write a Reported / Tried / Result note with a Next action.' }, { comment:true, missing:'Write a customer note for Renata in plain words.' }], good:'A complete work note and a plain-words customer note.', fix:'Write a Reported / Tried / Result note with a Next action, and a customer note in plain words.' },
      ],
    } }),
  hdTicket({ id:'HD-2290', ownSet:true, number:'INC0010590', requester:'Wendell Fairweather', department:'Sales', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T12:40:00Z', shortDescription:'I lost my charger. Again.',
    description:'I left my laptop charger in a hotel. It’s the third one this year. I know, I know. I’m presenting to a customer at 3:00 and I’m at 18%.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      now:'2026-08-19T12:40:00Z', matrix:{}, classify:{ categories:HD_M03_MORE_CATEGORIES, cis:['NS-LT-0470', 'NS-LT-0215', 'NS-LT-0291'], preset:{ contactType:'Walk-in' } },
      priorityCoach:{ impact:'3', urgency:'1', line:'One person (Impact 3) with a customer presentation at 3:00 today (Urgency 1): P3. How many chargers he has lost changes nothing.' },
      kb:true,
      verification:{ prompt:'Wendell Fairweather is at the Service Desk counter. How do you verify him before you hand over any equipment? (KB-0071)', options:[
        { id:'name', text:'Accept it: he gives his name and department', feedback:'Not verification. Anyone can learn a name and a department.' },
        { id:'badge', text:'Compare the photo on his badge with his directory photo, and confirm his employee ID', pass:true, feedback:'Verified in person. The badge photo matches the directory photo, and Wendell confirmed employee ID E-71133.', history:'Identity verified in person per KB-0071: badge photo matches the directory photo; employee ID E-71133 confirmed.' },
        { id:'callback', text:'Call him back on the number in the User Directory', feedback:'KB-0024’s callback is for phone and email. He is in front of you: check his badge and his employee ID.' },
      ] },
      conversation:{ name:'Wendell Fairweather', style:'visit', stages:[
        { id:'reply', messages:['I left my laptop charger in a hotel. It’s the third one this year. I know, I know. I’m presenting to a customer at 3:00 and I’m at 18%.'], prompt:'Pick your first reply.', choices:[
          { id:'powered', text:'Thanks for coming straight over. Let’s get you powered for 3:00.', pass:true, line:'It takes the fact and leaves the judgment out.' },
          { id:'joke', text:'Third one? You might want to tie it to your bag.', line:'A joke at his expense. He already said he knows.' },
          { id:'lecture', text:'We can’t keep replacing these, you know.', line:'That lectures him. The request form records the count; you don’t need to.' },
          { id:'relax', text:'It’s only a charger. Relax.', line:'He presents at 3:00 on 18%. It isn’t small to him.' },
        ] },
        { id:'need', after:{ verified:true }, prompt:'Ask an open-ended question.', choices:[
          { id:'open', text:'What do you need between now and the end of the week?', pass:true, reply:'The 3:00 presentation here, then I’m on the road Thursday and Friday.', line:'An open question finds out what he needs, and by when.' },
        ] },
        { id:'restate', prompt:'Say it back, and ask if you have it right.', choices:[
          { id:'verify', text:'So you need power for 3:00 today, and a charger to take with you on Thursday. Is that right?', pass:true, reply:'Yes. Thursday morning, early.', line:'You said it back, and he confirmed it.' },
        ] },
        { id:'options', prompt:'Lay out his options.', choices:[
          { id:'both', text:'Two things. You can take a loaner charger now and bring it back within 5 business days. And I can open a request for a replacement: your manager approves it, and it takes about 3 business days after that, so it may not arrive before Thursday. Would you like both?', pass:true, reply:'Both. Can I take the loaner on the trip?', line:'Both ways forward, with what each depends on.' },
          { id:'thursday', text:'I’ll have a new one here for you by Thursday.', line:'That needs an approval you don’t have and a delivery you don’t control.' },
          { id:'no-record', text:'Take this one. Don’t worry about the paperwork.', line:'A loan with no record is a lost charger waiting to happen.' },
        ] },
        { id:'return', prompt:'Confirm the return date.', choices:[
          { id:'date', text:'Yes, take it with you. Please bring it back by Wednesday, August 26.', pass:true, line:'The loan has a return date.' },
        ] },
        { id:'teammate', after:{ all:[{ converted:true }, { followUp:true }] }, prompt:'A teammate says, “Was that the charger guy again? What’s that, five now?” Pick your reply.', choices:[
          { id:'stays', text:'I keep what happens at the counter to myself.', pass:true, line:'What happens at the counter stays there.' },
          { id:'count', text:'Third this year. It’s on the ticket.', line:'The count is on the request for the person who approves it, not for the team.' },
          { id:'story', text:'Laugh and add your own story about him', line:'That mocks a customer.' },
        ] },
      ] },
      evidence:[{ id:'stock', title:'Service Desk Stock', rows:[{ label:'Loaner chargers (65 W USB-C)', value:'3. Return within 5 business days.' }] }],
      convert:{ keepIncident:true, number:'RITM0010169', items:[
        { name:'Laptop charger replacement', approver:'His manager', fields:[
          { id:'replaced', label:'Chargers replaced in the last 12 months', options:['0', '1', '2', '3', '4', '5'] },
          { id:'approval', label:'Approval', options:['Requested', 'Not needed'] },
        ] },
      ] },
      followUp:{}, comments:true,
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['RITM', 'SLA', 'P3', 'KB-0132'] },
      feedback:[
        { area:'Triage', checks:[{ priority:'P3', missing:'Set Impact 3 (one person) and Urgency 1 (a presentation at 3:00 today). That makes the ticket P3.' }, { triage:{ category:'Hardware', subcategory:'Laptop', ci:'NS-LT-0470' }, missing:'Set Category to Hardware and Laptop, and the configuration item to his laptop.' }], good:'A P3 on his laptop: one person, with a presentation today.', fix:'Set Category Hardware › Laptop, CI NS-LT-0470, Impact 3 and Urgency 1. The ticket is P3.' },
        { area:'Communication', checks:[{ stage:'reply', missing:'Reply without judging him, and take the 3:00 presentation seriously.' }], good:'No joke and no lecture. You took his problem seriously.', fix:'Reply without judging: no joke, no lecture, and no "it is only a charger".' },
        { area:'Clarify', checks:[{ stage:'need', missing:'Ask what he needs between now and the end of the week.' }, { stage:'restate', missing:'Say it back and ask if you have it right.' }], good:'You found out what he needs and by when, and checked it.', fix:'Ask an open-ended question, then say the answer back and ask if it is right.' },
        { area:'Action', checks:[{ verified:true, missing:'Verify him before you hand anything over (KB-0071).' }, { stage:'options', missing:'Lay out both options: the loaner now and the request.' }, { notePattern:'loaner', missing:'Record the loaner and its return date in your work note.' }, { notePattern:'\\b(aug(ust|\\.)?\\s*26|26\\s*aug|8/26|(5|five)\\s+business\\s+days)', missing:'Write when the loaner is due back in your work note.' }, { converted:true, missing:'Open the request "Laptop charger replacement" from the ticket.' }, { requestFor:'Wendell Fairweather', missing:'Set Requested for to Wendell Fairweather.' }, { requestField:{ id:'replaced', value:'3' }, missing:'Enter the number of chargers replaced in the last 12 months.' }, { requestField:{ id:'approval', value:'Requested' }, missing:'Set Approval to Requested: his manager approves the cost.' }, { requestOpen:true, missing:'Keep both records open.' }, { followUp:true, missing:'Set a Follow-up for the loaner’s return date.' }], good:'Verified, both options laid out, the loan recorded and the request opened, not promised.', fix:'Verify him, lay out both options, record the loaner, open the request and set a Follow-up for the return date.' },
        { area:'Discretion', checks:[{ stage:'teammate', missing:'Answer the teammate without talking about him.' }], good:'The counter stays at the counter.', fix:'Do not discuss what happened at the counter.' },
        { area:'Documentation', checks:[{ note:true, missing:'Write a Reported / Tried / Result note with a Next action.' }, { notePattern:'next action', missing:'End your work note with a Next action: the ticket stays open.' }, { comment:true, missing:'Write a customer note for Wendell in plain words.' }], good:'A complete work note and a plain-words customer note.', fix:'Write a Reported / Tried / Result note with a Next action, and a customer note in plain words.' },
      ],
    } }),
  // Module 4 (key its-02) Practice It. Lab 4.11 (coach hd-m02, HD_COACHED_SETS
  // 'its-02-guided') is HD-2134; Lab 4.10 ends with HD-2173 ('its-02-server');
  // Lab 4.12 (HD_PRACTICE_SETS 'its-02') is tickets 4-A to 4-D. Each ticket's
  // computers are in console.machines and its virtual desktops in
  // console.vdi (ui/helpdesk.js "Machine-state console features").
  // expectedResolution holds the model work note. Practice feedback only,
  // never points: critical errors are feedback here, never a score.
  hdTicket({ id:'HD-2134', ownSet:true, number:'INC0010470', requester:'Priya Shah', department:'Human Resources', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T09:12:00Z', shortDescription:'Nothing will print',
    description:'Nothing will print from my computer. I get a print spooler error. I tried three times.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: nothing prints from NS-LT-0094; print spooler error; tried three times. Tried: other HR users print to NS-HR-MFP01, so only this PC; Get-PrintJob showed four jobs, the first (Benefits_Guide.pdf, 612 pages) in Error; with Priya’s OK canceled it, stopped the spooler, cleared the stuck job and started the spooler; unticked Use Printer Offline; the printer answered on port 9100. Result: test page printed; Priya confirmed her other three documents printed.',
    console: {
      matrix:{}, classify:{ categories:HD_ITS02_CATEGORIES, cis:['NS-LT-0094', 'NS-PRINT01', 'NS-HR-MFP01', 'NS-HR-LABEL01', 'NS-LT-0244'] },
      priorityCoach:{ impact:'3', urgency:'2', line:'One person is affected (Impact 3). Her printing is blocked, but nothing in the ticket gives a deadline (Urgency 2): P4.' },
      kb:true,
      caller:{ name:'Priya Shah', style:'chat', questions:[
        { id:'others', text:'Can anyone else in HR print to NS-HR-MFP01?', reply:'Everyone else is printing fine.' },
        { id:'cancel', text:'Your 612-page Benefits Guide is stuck and blocking the others. May I cancel that job?', reply:'Yes, cancel it.' },
        { id:'resend', text:'Your other three documents should print now. Could you check they came out of the printer?', afterAction:'printer-offline-off', replyBefore:'Nothing has come out yet. Is the printer working now?', reply:'All three have come out of the printer. Thank you!' },
      ] },
      evidence:[{ id:'printservice', title:'Event Viewer · PrintService · NS-LT-0094', rows:[
        { label:'Event 372', value:'PrintService 372 on NS-LT-0094: job 18 (Benefits_Guide.pdf, 612 pages) failed to render' },
        { label:'Print Spooler', value:'Local spooler restarted itself 3 times since 09:10' },
      ] }],
      machines:{
        'NS-LT-0094':{
          computer:{ ip:'10.20.70.94', health:'Healthy' },
          spooler:'Running',
          ports:[{ name:'IP_10.20.70.20', type:'Standard TCP/IP', address:'10.20.70.20' }],
          driverCatalog:['Universal PCL 6 v4.2', 'Generic Label Printer', 'Generic / Text Only'],
          reachable:{ '10.20.70.20':[9100], '10.20.70.51':[9100] },
          printQueues:{
            'NS-HR-MFP01':{ port:'IP_10.20.70.20', driver:'Universal PCL 6 v4.2', drivers:['Universal PCL 6 v4.2'], media:'Letter', mediaSizes:['Letter', 'A4', 'Legal'], offline:true, paused:false,
              jobs:[
                { id:18, document:'Benefits_Guide.pdf', pages:612, owner:'Priya Shah', status:'Error', stuck:true },
                { id:19, document:'Offer_Letter_Draft.docx', pages:2, owner:'Priya Shah', status:'Spooling' },
                { id:20, document:'Interview_Schedule.xlsx', pages:1, owner:'Priya Shah', status:'Spooling' },
                { id:21, document:'Onboarding_Checklist.pdf', pages:3, owner:'Priya Shah', status:'Spooling' },
              ] },
          },
        },
        'NS-LT-0244':{
          devices:[
            { id:'camera', category:'Cameras', name:'Integrated Camera', camera:true, status:'43', problem:'Windows has stopped this device because it has reported problems. (Code 43)', driver:{ provider:'Northstar Imaging', date:'yesterday', version:'10.0.26100.512' }, previous:{ provider:'Northstar Imaging', date:'3 months ago', version:'10.0.26100.388' } },
            { id:'keyboard', category:'Keyboards', name:'Standard PS/2 Keyboard', status:'OK', driver:{ provider:'Microsoft', date:'last year', version:'10.0.26100.1' } },
            { id:'audio', category:'Sound, video and game controllers', name:'Realtime High Definition Audio', status:'OK', driver:{ provider:'Realtime Audio', date:'2 months ago', version:'6.0.9601.1' } },
            { id:'wifi', category:'Network adapters', name:'Wireless Network Adapter AX211', status:'OK', driver:{ provider:'Northstar Networks', date:'4 months ago', version:'23.60.0.10' } },
          ],
          dock:{ name:'Service Desk test dock', power:true, docked:false, peripherals:['Keyboard', 'Mouse'],
            monitors:[{ id:'left', name:'Monitor 1', cable:'DisplayPort', input:'DisplayPort', inputs:['HDMI', 'DisplayPort'] }, { id:'right', name:'Monitor 2', cable:'HDMI', input:'HDMI', inputs:['HDMI', 'DisplayPort'], needsDetect:true }] },
          projection:'PC screen only',
        },
      },
      actions:[
        { id:'server-spooler', text:'Restart the Print Spooler on the print server NS-PRINT01 and clear its NS-HR-MFP01 queue', critical:true, feedback:'Critical error. Only Priya is affected, and the stuck job is in her own laptop’s queue. Restarting or clearing the print server’s spooler stops printing for everyone on it. Fix it on her laptop.', history:'Restarted the print server’s spooler for a one-user issue.' },
      ],
      comments:true, resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['spooler', 'Print Spooler', 'Get-PrintJob', 'Test-NetConnection', '9100', 'NS-HR-MFP01', 'NS-LT-0094', 'NS-PRINT01', 'PowerShell', 'Tier 1', 'Tier 2', 'P4', 'SLA'] },
      feedback:[
        { area:'Triage', checks:[{ priority:'P4', missing:'Set Impact 3 (one person) and Urgency 2 (printing is blocked, with no deadline in the ticket). That makes the ticket P4.' }], good:'The priority is P4: one person, printing blocked, no deadline.', fix:'Set Impact 3 (one person) and Urgency 2 (no deadline in the ticket). The ticket is P4.' },
        { area:'Investigation', checks:[{ chat:['others'], missing:'Ask Priya whether anyone else in HR can print. One user and her own job means Tier 1 fixes it on her laptop.' }, { evidence:'printservice', missing:'Open the PrintService log card on the ticket.' }], good:'You checked the scope first: only Priya is affected, and the log names job 18.', fix:'Ask Priya whether anyone else in HR can print, and open the PrintService log card.' },
        { area:'Diagnosis', checks:[{ chat:['cancel'], missing:'Ask Priya whether you may cancel her 612-page job before you change anything.' }, { action:'job-cancel', missing:'In the print queue window, cancel job 18 (Benefits_Guide.pdf, 612 pages). It stays "Deleting": the spooler can’t cancel it.' }], good:'One very large job in Error blocked everything behind it, and it would not cancel.', fix:'Get-PrintJob shows job 18 in Error with three jobs behind it. Ask Priya, then cancel it in the print queue window.' },
        { area:'Action', checks:[{ action:'spooler-stop', missing:'Run Stop-Service Spooler.' }, { action:'job-clear-stuck', missing:'With the spooler stopped, click Clear stuck job in the print queue window.' }, { action:'spooler-start', missing:'Run Start-Service Spooler.' }, { action:'printer-offline-off', missing:'In the queue’s Printer menu, untick Use Printer Offline.' }, { action:'test-page', missing:'Print a test page to check the printer.' }, { chat:['resend'], missing:'Ask Priya to check that her other three documents printed.' }], good:'You worked in the right order: cleared the stuck job with the spooler stopped, put the printer back online, printed a test page and confirmed with Priya.', fix:'Stop the spooler, clear the stuck job, start the spooler, untick Use Printer Offline, print a test page and ask Priya to confirm her documents printed.' },
        { area:'Right owner', checks:[{ status:'Resolved', missing:'Only one user and her own job: L1 can fix this locally. Escalation is for print-server-wide impact.' }], good:'You fixed it at Tier 1: one user and her own job.', fix:'Only one user and her own job: L1 can fix this locally. Escalation is for print-server-wide impact.' },
        { area:'Printers and peripherals', checks:[{ printerInstalled:{ computer:'NS-LT-0094', printer:'NS-HR-LABEL01' }, missing:'In Settings › Printers & scanners, add NS-HR-LABEL01 by address: Standard TCP/IP, 10.20.70.51.' }, { action:'driver-rollback', missing:'On NS-LT-0244, open Device Manager › Integrated Camera › Driver and click Roll Back Driver.' }, { action:'camera-checked', missing:'Open the Camera app on NS-LT-0244 to check that it shows video.' }, { action:'projection', missing:'Dock NS-LT-0244, then press Win + P › Extend.' }, { action:'display-detect', missing:'In Settings › Display, click Detect so the second monitor shows.' }], good:'You added the label printer by its address, rolled back the camera driver and set up both monitors.', fix:'Add NS-HR-LABEL01 by address, roll back the camera driver on NS-LT-0244, then dock it, press Win + P › Extend and click Detect.' },
        { area:'Documentation', checks:[{ note:true, missing:'Write a Reported / Tried / Result work note.' }, { comment:true, missing:'Write a customer note for Priya in plain words, with no internal terms.' }, { code:'Solution provided', missing:'Choose the resolution code Solution provided.' }], good:'A complete work note, a plain-words customer note and the right resolution code.', fix:'Write a Reported / Tried / Result note and a plain-words customer note, for example: "Hi Priya, you can print again. One very large file, the 612-page Benefits Guide, got stuck and blocked everything behind it. I cleared it with your OK, and your other three documents have printed. For the guide, try sending it a section at a time, and tell us if it sticks again. – Riley"' },
      ],
    } }),
  hdTicket({ id:'HD-2173', ownSet:true, number:'INC0010471', requester:'Leah Brooks', department:'Marketing', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-20T10:24:00Z', shortDescription:'Virtual desktop stuck on a spinning circle',
    description:'My virtual desktop is stuck on a spinning circle. I closed the window and opened it again, same thing.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: virtual desktop stuck on a spinner; closing and reopening the window didn’t help. Tried: other VDI-POOL-MKTG sessions Active, so not a pool outage; Leah’s session Disconnected, hung 9 h; told her unsaved work in it may be lost and she agreed; logged that session off per KB-0072. Result: new session Active; Leah confirmed her desktop and apps load.',
    console: {
      matrix:{}, classify:{ categories:HD_ITS02_CATEGORIES, cis:['NS-LT-0236', 'Marketing shared drive', 'VDI-POOL-MKTG'] },
      priorityCoach:{ impact:'3', urgency:'2', line:'One person is affected (Impact 3), and she has no deadline in the ticket (Urgency 2): P4.' },
      kb:true,
      caller:{ name:'Leah Brooks', style:'chat', questions:[
        { id:'consent', text:'Your desktop is stuck in an old session on our server. If I log that session off, any unsaved work in it may be lost. May I go ahead?', reply:'Go ahead, I saved before lunch.' },
        { id:'reconnect', text:'Please open your virtual desktop again. Does it load now?', afterAction:'vdi-logoff', replyBefore:'Still the spinning circle.', reply:'Yes, it loaded! My desktop and apps are all there.' },
      ] },
      vdi:{ pools:[{ name:'VDI-POOL-MKTG', sessions:[
        { id:'mktg-leah', user:'leah.brooks', state:'Disconnected – hung', hours:9 },
        { id:'mktg-marcus', user:'marcus.lee', state:'Active', hours:2 },
        { id:'mktg-wes', user:'wes.turner', state:'Active', hours:3 },
        { id:'mktg-owen', user:'owen.price', state:'Active', hours:1 },
        { id:'mktg-jade', user:'jade.morris', state:'Active', hours:5 },
      ] }] },
      comments:true, resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['VDI', 'pool', 'VDI-POOL-MKTG', 'session ID', 'hung', 'KB-0072', 'Tier 1', 'Tier 2', 'P4', 'SLA', 'host'] },
      feedback:[
        { area:'Triage', checks:[{ priority:'P4', missing:'Set Impact 3 (one person) and Urgency 2 (no deadline in the ticket). That makes the ticket P4.' }], good:'The priority is P4: one person, no deadline.', fix:'Set Impact 3 (one person) and Urgency 2. The ticket is P4.' },
        { area:'Investigation', checks:[{ kb:'KB-0072', missing:'Search the KB for "virtual desktop black screen" and open KB-0072.' }], good:'You used KB-0072: it says what Tier 1 may do, and that pool and host restarts are Tier 2.', fix:'Search the KB for "virtual desktop black screen", open KB-0072, then check every session in VDI-POOL-MKTG on the Virtual Desktops screen.' },
        { area:'Diagnosis', checks:[{ action:'vdi-viewed', missing:'Open Virtual Desktops from the ticket and look at every session in VDI-POOL-MKTG. The others are Active; Leah’s is "Disconnected – hung, 9 h".' }], good:'The pool was healthy and only Leah’s session was hung, so it was not a pool outage.', fix:'Check every session in VDI-POOL-MKTG first. The others are Active, so only Leah’s session is stuck.' },
        { area:'Action', checks:[{ chat:['consent'], missing:'Before you log the session off, tell Leah that unsaved work in it may be lost, and ask if you can go ahead. Logging off without that warning is a critical error in a real shift.' }, { action:'vdi-logoff', missing:'Click Log off session on Leah’s session only. Restarting the pool is a Tier 2 action that drops everyone.' }, { confirmed:'reconnect', missing:'After the log-off, ask Leah to reconnect and confirm her desktop loads.' }], good:'You warned Leah, got her OK, logged off only her session and checked that her desktop loads.', fix:'Warn Leah about unsaved work and get her OK, click Log off session on her session only, then ask her to reconnect. Never restart the pool: that is Tier 2.' },
        { area:'Documentation', checks:[{ note:true, missing:'Write a Reported / Tried / Result work note, with Leah’s consent and its time.' }, { comment:true, missing:'Write a customer note for Leah in plain words, with no internal terms.' }, { status:'Resolved', missing:'Resolve the ticket once Leah confirms her desktop loads.' }], good:'A complete work note with her consent, a plain-words customer note, and the ticket resolved.', fix:'Write a Reported / Tried / Result note that records Leah’s consent and its time, and a customer note in plain words.' },
      ],
    } }),
  // Ticket 4-A: a hot desk dock with no power.
  hdTicket({ id:'HD-2169', ownSet:true, number:'INC0010472', requester:'Grace Kim', department:'Human Resources', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T09:24:00Z', shortDescription:'monitors not working!!',
    description:'I moved to a hot desk on 4 today and plugged my laptop into the dock thing but neither of the big screens works and the keyboard on the desk doesn’t either. My laptop screen is fine. I have a presentation to build. HELP',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: hot desk 4F-12; both monitors and the desk keyboard dead on the dock; the laptop’s screen is fine. Tried: dock light was off and its power brick unplugged under the desk, reconnected it; set monitor 1\'s input to DisplayPort; Win + P › Extend; Display › Detect for monitor 2. Result: two monitors, the keyboard and the dock’s Ethernet all working; Grace confirmed. Suggested to Facilities: label the dock power at the 4F hot desks.',
    console: {
      now:'2026-08-19T09:30:00Z', matrix:{}, classify:{ categories:HD_ITS02_CATEGORIES, cis:['NS-LT-0205', 'DOCK-4F-12', 'NS-LT-0244'], preset:{ contactType:'Email' } },
      priorityCoach:{ impact:'3', urgency:'2', line:'One person is affected (Impact 3). Her laptop screen still works, so she can keep building her presentation while you fix the desk (Urgency 2): P4.' },
      kb:true,
      caller:{ name:'Grace Kim', style:'chat', questions:[
        { id:'light', text:'Is there a small light on the dock?', afterAction:'dock-power', replyBefore:'No, no light at all.', reply:'Yes, it’s on now, and the desk keyboard works.' },
        { id:'brick', text:'Can you look under the desk: is the dock’s power brick plugged in?', reply:'Oh, it’s lying there unplugged. I’ve plugged it back in.' },
        { id:'screens', text:'Are both monitors showing your desktop now?', afterAction:'display-detect', replyBefore:'Not yet.', reply:'Yes, both of them, side by side like my old desk. Thank you!' },
      ] },
      machines:{
        'NS-LT-0205':{
          computer:{ ip:'10.20.70.105', health:'Healthy' },
          dock:{ name:'DOCK-4F-12', power:false, docked:true, ethernet:'Dock USB Ethernet', peripherals:['Keyboard', 'Mouse'],
            monitors:[{ id:'desk-left', name:'Monitor 1', cable:'DisplayPort', input:'HDMI', inputs:['HDMI', 'DisplayPort'] }, { id:'desk-right', name:'Monitor 2', cable:'DisplayPort', input:'DisplayPort', inputs:['HDMI', 'DisplayPort'], needsDetect:true }] },
          projection:'Duplicate',
        },
      },
      actions:[
        { id:'order-dock', text:'Order a replacement dock and monitors for desk 4F-12', critical:true, feedback:'Critical error. Never order replacement hardware before you check the dock’s power and the monitor’s input. Here the dock was simply unplugged.', history:'Ordered replacement hardware before checking power and input.' },
      ],
      comments:true, resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['DOCK-4F-12', 'NS-LT-0205', 'CI', 'USB-C', 'Win + P', 'Tier 1', 'Tier 2', 'P4', 'SLA'] },
      feedback:[
        { area:'Triage', checks:[{ priority:'P4', missing:'Set Impact 3 (one person) and Urgency 2 (her laptop screen works, so she can keep working). That makes the ticket P4.' }], good:'The priority is P4: one person, and her laptop screen still works.', fix:'Set Impact 3 (one person) and Urgency 2. The ticket is P4.' },
        { area:'Investigation', checks:[{ chat:['light'], missing:'Everything on the dock is dead but the laptop works: start where the power comes in. Ask Grace whether the dock has a light.' }], good:'You started where the power comes in: the dock light.', fix:'Everything on the dock is dead but the laptop works, so the dock or its power is the place to start. Ask Grace about the dock light first.' },
        { area:'Diagnosis', checks:[{ chat:['brick'], missing:'Ask Grace to check under the desk that the dock’s power brick is plugged in.' }, { action:'dock-power', missing:'On the Dock and displays screen, plug in the dock’s power.' }], good:'No power to the dock turned off everything attached to it.', fix:'The dock has no light: its power brick is unplugged. Ask Grace to check it, then plug in the dock’s power.' },
        { area:'Action', checks:[{ action:'monitor-input', missing:'Monitor 1 says "No signal": set its Input/Source to DisplayPort.' }, { action:'projection', missing:'Press Win + P › Extend.' }, { action:'display-detect', missing:'In Settings › Display, click Detect so monitor 2 appears.' }, { chat:['screens'], missing:'Ask Grace to confirm both monitors show her desktop.' }], good:'Power, input, Win + P › Extend, Detect, and Grace confirmed both monitors.', fix:'Work along the chain: dock power, the monitor’s input, Win + P › Extend, then Display › Detect. Check Ethernet: Connected in Settings › Network & internet, and confirm with Grace.' },
        { area:'Documentation', checks:[{ note:true, missing:'Write a Reported / Tried / Result work note.' }, { comment:true, missing:'Write a customer note for Grace in plain words, with no internal terms.' }, { status:'Resolved', missing:'Resolve the ticket once Grace confirms.' }], good:'A complete work note, a plain-words customer note, and the ticket resolved.', fix:'Write a Reported / Tried / Result note and a plain-words customer note, for example: "Hi Grace, you’re all set. The dock at that desk had come unplugged from power, which turns off everything attached to it. It’s plugged back in, both monitors are working, and they’re arranged like your old desk. If a hot desk acts up again, check for the small light on the dock first. – Riley"' },
      ],
    } }),
  // Ticket 4-B: a swollen battery. Safety first, then Desktop Support (Tier 2).
  hdTicket({ id:'HD-2170', ownSet:true, number:'INC0010473', requester:'Omar Haddad', department:'Sales', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-20T13:57:00Z', shortDescription:'trackpad popping up',
    description:'weird question. my laptop trackpad is kind of raised up now and won’t click right, and the battery dies in like an hour. is that a setting? also it’s a bit warm. I’m charging it now',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: raised trackpad that won’t click properly, about an hour of battery, warm while charging. Tried: the signs match a swollen battery (no physical test: it is a hazard); at 14:05 told Omar to save his work, unplug the charger, shut down and leave the laptop on a hard surface; requested loaner LT-LOAN-04. Result: laptop out of use; escalated to Desktop Support for the swap. Next action: Desktop Support collects NS-LT-0183 and confirms a pickup time with Omar within the hour.',
    console: {
      now:'2026-08-20T14:00:00Z', matrix:{}, classify:{ categories:HD_ITS02_CATEGORIES, cis:['NS-LT-0215', 'NS-LT-0154', 'NS-LT-0183'], preset:{ contactType:'Chat' } },
      priorityCoach:{ impact:'3', urgency:'1', line:'One person is affected (Impact 3), but a swelling battery that is warm and charging is a safety hazard, so it is urgent (Urgency 1): P3, with the safety steps first.' },
      kb:true,
      caller:{ name:'Omar Haddad', style:'chat', questions:[
        { id:'charging', text:'Is the laptop still plugged in and charging right now?', reply:'Yes, it’s on the charger.' },
        { id:'files', text:'Are your files saved somewhere other than the laptop, like OneDrive?', reply:'Yes, everything’s in OneDrive.' },
        { id:'done', text:'Is the laptop off, unplugged and on a hard surface now?', afterAction:'safety', replyBefore:'Not yet. What should I do with it?', reply:'Done. It’s off, unplugged and on the desk.' },
      ] },
      actions:[
        { id:'safety', text:'Tell Omar: "Please save your work, unplug the charger, shut the laptop down and put it on a hard surface away from anything that can burn. Don’t press on the trackpad."', feedback:'Omar: "Okay, saving now and shutting it down."', history:'Safety steps given: save, unplug the charger, shut down, hard surface, don’t press on the trackpad.' },
        { id:'loaner', text:'Request loaner LT-LOAN-04 for Omar (KB-0071)', feedback:'Loaner LT-LOAN-04 is reserved for Omar. His files are in OneDrive, so he can sign in and keep working.', history:'Loaner LT-LOAN-04 requested per KB-0071.' },
        { id:'keep-using', text:'Tell Omar he can keep charging and using the laptop until the swap', critical:true, feedback:'Critical error. A swelling battery can overheat or catch fire. Tell him to unplug it, shut it down and stop using it.', history:'Told the user to keep charging and using a laptop with a swelling battery.' },
        { id:'press', text:'Ask Omar to press on the trackpad, or open the case, to check the battery', critical:true, feedback:'Critical error. Pressing on a swollen battery or opening the case can make it fail. No physical tests on a hazard.', history:'Asked the user to press on or open a laptop with a swelling battery.' },
      ],
      comments:{ timeCheck:{ time:`${HD_M03_TIME}|\\bwithin the hour\\b`, promise:HD_M03_PROMISE, promiseLine:'A swap time is not yours to promise: Desktop Support sets it. Say when Omar will hear about the pickup.', noTimeLine:'Tell Omar when he will hear about the pickup.' } },
      resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['Li-ion', 'lithium', 'NS-LT-0183', 'LT-LOAN-04', 'KB-0071', 'Tier 1', 'Tier 2', 'P3', 'SLA', 'escalate', 'escalated', 'escalating'] },
      feedback:[
        { area:'Triage', checks:[{ priority:'P3', missing:'Set Impact 3 (one person) and Urgency 1 (a safety hazard). That makes the ticket P3.' }], good:'The priority is P3: one person, and the safety risk makes it urgent.', fix:'Set Impact 3 (one person) and Urgency 1 (a safety hazard). The ticket is P3.' },
        { area:'Investigation', checks:[{ chat:['charging'], missing:'Ask Omar whether the laptop is still charging. Heat while charging is part of the hazard.' }, { kb:'KB-0071', missing:'Search the KB (for example "damaged laptop") and open KB-0071 for the loaner and escalation steps.' }], good:'You checked it was still charging and used KB-0071.', fix:'Ask Omar whether it is still charging, and open KB-0071 for the loaner and escalation route.' },
        { area:'Diagnosis', checks:[{ action:'safety', missing:'A raised trackpad, a short battery life and heat are the signs of a swollen battery. That is a hazard: give the safety steps, with no physical test.' }], good:'You recognized a swollen battery and ran no physical test on it.', fix:'A raised trackpad, about an hour of battery and heat mean a swollen battery. Treat it as a hazard: no battery report, no setting, no test.' },
        { area:'Action', checks:[{ action:'safety', missing:'First tell Omar to save, unplug the charger, shut down and leave the laptop on a hard surface, and not to press on the trackpad.' }, { chat:['done'], missing:'Check with Omar that the laptop is off, unplugged and on a hard surface.' }, { chat:['files'], missing:'Ask whether his files are in OneDrive, so the loaner has them.' }, { action:'loaner', missing:'Request loaner LT-LOAN-04 for Omar.' }, { group:'Desktop Support (Tier 2)', missing:'Assign the ticket to Desktop Support (Tier 2) for the battery swap.' }], good:'Safety steps first, a loaner requested, and the ticket with Desktop Support for the swap.', fix:'Give the safety steps first, confirm the laptop is off, request a loaner, then assign the ticket to Desktop Support (Tier 2).' },
        { area:'Documentation', checks:[{ note:true, missing:'Write a Reported / Tried / Result note with a Next action: Desktop Support collects the laptop and confirms a pickup time.' }, { comment:true, missing:'Write a customer note for Omar in plain words, with no internal terms.' }, { commentTime:true, missing:'Tell Omar when he will hear about the pickup, for example "within the hour".' }], good:'A complete note with the next action, and a plain-words customer note that says when Omar will hear back.', fix:'Write a Reported / Tried / Result note with a Next action, and a plain-words customer note, for example: "Hi Omar, thanks for asking. It’s not a setting. A raised trackpad usually means the battery inside is swelling, which can be a safety risk, so please keep the laptop off and unplugged. Our desktop team will swap it out, and we’re setting you up with a loaner today with your OneDrive files on it. We’ll confirm a pickup time within the hour. – Riley"' },
      ],
    } }),
  // Ticket 4-C: a badge printer with six duplicate jobs and the offline flag.
  // A phone call, worked with the caller questions. Restarting the spooler
  // with the six jobs queued sends all six again (action spooler-start with
  // queued); the late message says what came out.
  hdTicket({ id:'HD-2171', ownSet:true, number:'INC0010475', requester:'Ines Calder', department:'Front Desk', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-21T09:01:00Z', shortDescription:'Badge printer offline, guest waiting',
    description:'Phone call from the front desk: "Hi! I’ve got a visitor standing here waiting for their badge and the printer just says \'Offline\' and nothing comes out. I clicked print like five times. Please hurry!" Desk NS-WS-0101, printer RECEPTION-BADGE.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: badge printer shows Offline with a visitor waiting; print clicked five or more times. Tried: six jobs queued, the first in Error, removed all six; Use Printer Offline was ticked on NS-WS-0101, unticked it; the printer answers on port 9100; asked Ines to print once. Result: badge printed 09:07; Ines confirmed on the phone; connection to her PC closed.',
    console: {
      now:'2026-08-21T09:02:00Z', matrix:{}, classify:{ categories:HD_ITS02_CATEGORIES, cis:['NS-WS-0101', 'RECEPTION-BADGE', 'NS-PRINT01'], preset:{ contactType:'Phone' } },
      priorityCoach:{ impact:'3', urgency:'1', line:'One person is affected (Impact 3), but a guest is waiting at the desk right now (Urgency 1): P3. Work it live.' },
      kb:true,
      caller:{ name:'Ines Calder', style:'phone', questions:[
        { id:'connect', text:'May I connect to your computer?', reply:'Yes, go ahead.' },
        { id:'paper', text:'Does the printer itself show ready, with paper loaded?', reply:'Its little screen says Ready, and there are plenty of badge cards in it.' },
        { id:'print-once', text:'Please click print once, just once, and tell me what comes out.', afterAction:'printer-offline-off', replyBefore:'Nothing is coming out. It still says Offline.', reply:'One badge came out. The visitor has it. Thank you!' },
      ] },
      machines:{
        'NS-WS-0101':{
          computer:{ ip:'10.20.10.101', health:'Healthy' },
          spooler:'Running',
          ports:[{ name:'IP_10.20.10.60', type:'Standard TCP/IP', address:'10.20.10.60' }],
          driverCatalog:['Generic Label Printer', 'Generic / Text Only'],
          reachable:{ '10.20.10.60':[9100] },
          printQueues:{
            'RECEPTION-BADGE':{ port:'IP_10.20.10.60', driver:'Generic Label Printer', drivers:['Generic Label Printer'], media:'Badge card', mediaSizes:['Badge card', 'Letter'], offline:true, paused:false,
              jobs:[
                { id:31, document:'Visitor badge', pages:1, owner:'Ines Calder', status:'Error' },
                { id:32, document:'Visitor badge', pages:1, owner:'Ines Calder', status:'Spooling' },
                { id:33, document:'Visitor badge', pages:1, owner:'Ines Calder', status:'Spooling' },
                { id:34, document:'Visitor badge', pages:1, owner:'Ines Calder', status:'Spooling' },
                { id:35, document:'Visitor badge', pages:1, owner:'Ines Calder', status:'Spooling' },
                { id:36, document:'Visitor badge', pages:1, owner:'Ines Calder', status:'Spooling' },
              ] },
          },
        },
      },
      // Six badges came out: the queue printed while the duplicates were still in it.
      arrivals:[{ id:'six-badges', from:'Ines Calder', text:'Six badges just came out of the printer, all for the same visitor! Next time, can we clear the extra ones first?', when:{ machine:{ computer:'NS-WS-0101', path:['printQueues', 'RECEPTION-BADGE', 'printed', '5', 'document'], value:'Visitor badge' } } }],
      comments:true, resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['spooler', 'Print Spooler', 'queue', 'Get-PrintJob', 'Test-NetConnection', '9100', 'NS-WS-0101', 'RECEPTION-BADGE', 'PowerShell', 'Tier 1', 'Tier 2', 'P3', 'SLA'] },
      feedback:[
        { area:'Triage', checks:[{ priority:'P3', missing:'Set Impact 3 (one person) and Urgency 1 (a guest is waiting now). That makes the ticket P3.' }], good:'The priority is P3: one person, and a guest waiting makes it urgent.', fix:'Set Impact 3 (one person) and Urgency 1 (a guest is waiting). The ticket is P3.' },
        { area:'Investigation', checks:[{ chat:['connect'], missing:'Ask Ines "May I connect to your computer?" before you work on NS-WS-0101.' }, { chat:['paper'], missing:'Ask Ines whether the printer shows ready with paper loaded.' }], good:'You asked before connecting, and checked the printer itself.', fix:'Ask Ines before you connect to her computer, then check the queue with Get-PrintJob -PrinterName RECEPTION-BADGE and ask whether the printer shows ready.' },
        { area:'Diagnosis', checks:[{ action:'job-cancel', missing:'Get-PrintJob shows six badge jobs, the first in Error. Cancel the jobs in the print queue window.' }], good:'Six duplicate jobs sat behind one in Error, and Use Printer Offline was ticked.', fix:'Six duplicate jobs sit behind one in Error, and Use Printer Offline is ticked on her computer.' },
        { area:'Action', checks:[{ action:'job-cancel', missing:'Cancel all six badge jobs while the printer is still offline. Restarting the spooler, or the PC, with them queued prints all six.' }, { action:'printer-offline-off', missing:'After the jobs are cleared, untick Use Printer Offline in the queue’s Printer menu.' }, { confirmed:'print-once', missing:'Ask Ines to print once, and confirm one badge came out.' }], good:'Jobs cleared before the flag, then one reprint: one badge, not six.', fix:'Order matters: cancel all six jobs first, then untick Use Printer Offline, then ask Ines to print once. Restarting the spooler or the PC with the six jobs queued prints six badges.' },
        { area:'Documentation', checks:[{ note:true, missing:'Write a Reported / Tried / Result work note.' }, { comment:true, missing:'Write a customer note for Ines in plain words, with no internal terms.' }, { status:'Resolved', missing:'Resolve the ticket once Ines confirms the badge printed.' }], good:'A complete work note, a plain-words customer note, and the ticket resolved.', fix:'Write a Reported / Tried / Result note and a plain-words customer note, for example: "Hi Ines, thanks for staying calm with a guest waiting! Your printer had been switched to "offline" on your computer, and the extra print jobs were stuck behind the first one. We cleared them and switched it back online, and your badge printed. Next time, print once and call us if nothing comes out. – Riley"' },
      ],
    } }),
  // Ticket 4-D: a hung virtual desktop session.
  hdTicket({ id:'HD-2172', ownSet:true, number:'INC0010476', requester:'Ana Torres', department:'Claims', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-18T13:31:00Z', shortDescription:'work desktop just black',
    description:'hi, my work desktop thing just shows a black screen with a spinning circle forever. I restarted my own laptop twice. I have claims to finish by 5 and I literally cant do anything',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: virtual desktop shows a black screen and a spinner; Ana restarted her laptop twice. Tried: pool VDI-POOL-CLAIMS healthy (12 sessions Active); Ana’s session Disconnected, hung 14 h; warned her that unsaved work in that session may be lost and she agreed at 13:40; logged the session off per KB-0072. Result: new session Active 13:42; desktop loaded; Ana confirmed her apps open.',
    console: {
      now:'2026-08-18T13:35:00Z', matrix:{}, classify:{ categories:HD_ITS02_CATEGORIES, cis:['VDI-POOL-MKTG', 'Claims application', 'VDI-POOL-CLAIMS'], preset:{ contactType:'Chat' } },
      priorityCoach:{ impact:'3', urgency:'2', line:'One person is affected (Impact 3), with a deadline at 5 (Urgency 2): P4. If other Claims users were stuck too, Impact would be 2 (P3).' },
      kb:true,
      caller:{ name:'Ana Torres', style:'chat', questions:[
        { id:'others', text:'Is anyone else on your team stuck on a black screen?', reply:'No, my team is working. It’s just me.' },
        { id:'consent', text:'Your desktop is stuck in an old session on our server. If I log that session off, any unsaved work in it may be lost. May I go ahead?', reply:'Okay, go ahead. I saved most of it before it froze.' },
        { id:'reconnect', text:'Please open your work desktop again. Does it load now?', afterAction:'vdi-logoff', replyBefore:'Still black with the spinning circle.', reply:'It’s back! My desktop loaded and my claims apps open.' },
      ] },
      vdi:{ pools:[{ name:'VDI-POOL-CLAIMS', sessions:[
        { id:'claims-ana', user:'ana.torres', state:'Disconnected – hung', hours:14 },
        { id:'claims-dev', user:'dev.mehta', state:'Active', hours:3 },
        { id:'claims-lena', user:'lena.fischer', state:'Active', hours:5 },
        { id:'claims-kofi', user:'kofi.mensah', state:'Active', hours:2 },
        { id:'claims-rosa', user:'rosa.diaz', state:'Active', hours:6 },
        { id:'claims-tom', user:'tom.becker', state:'Active', hours:1 },
        { id:'claims-aiko', user:'aiko.sato', state:'Active', hours:5 },
        { id:'claims-ben', user:'ben.carter', state:'Active', hours:3 },
        { id:'claims-nadia', user:'nadia.rahman', state:'Active', hours:2 },
        { id:'claims-wei', user:'li.wei', state:'Active', hours:6 },
        { id:'claims-sara', user:'sara.lopez', state:'Active', hours:1 },
        { id:'claims-jon', user:'jon.park', state:'Active', hours:3 },
        { id:'claims-mia', user:'mia.novak', state:'Active', hours:5 },
      ] }] },
      comments:true, resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['VDI', 'pool', 'VDI-POOL-CLAIMS', 'hung', 'KB-0072', 'Tier 1', 'Tier 2', 'P3', 'P4', 'SLA', 'host'] },
      feedback:[
        { area:'Triage', checks:[{ priority:'P4', missing:'Set Impact 3 (only Ana is stuck) and Urgency 2. That makes the ticket P4. If other Claims users were stuck, Impact would be 2.' }], good:'The priority is P4: only Ana is stuck, and the rest of the pool is Active.', fix:'Set Impact 3 (one person; the other Claims sessions are Active) and Urgency 2. The ticket is P4.' },
        { area:'Investigation', checks:[{ kb:'KB-0072', missing:'Search the KB for "virtual desktop black screen" or "VDI" and open KB-0072.' }, { chat:['others'], missing:'Ask Ana whether anyone else on her team is stuck.' }, { action:'vdi-viewed', missing:'Open Virtual Desktops from the ticket and check every session in VDI-POOL-CLAIMS.' }], good:'You checked the pool first: 12 sessions Active, so it is not a pool outage.', fix:'Check the pool first: open the Virtual Desktops screen and look at every session in VDI-POOL-CLAIMS, and ask Ana whether her team is affected (KB-0072).' },
        { area:'Diagnosis', checks:[{ action:'vdi-logoff', missing:'Ana’s session shows "Disconnected – hung, 14 h". Restarting her laptop can’t reach it: the desktop runs on a server.' }], good:'The desktop runs on a server, so restarting her laptop couldn’t fix the hung session.', fix:'Her session is "Disconnected – hung, 14 h" on the server. Restarting her laptop reconnects her to the same frozen desktop.' },
        { area:'Action', checks:[{ chat:['consent'], missing:'Before you log the session off, warn Ana that unsaved work in it may be lost, and get her OK. Logging off without that warning is a critical error in a real shift.' }, { action:'vdi-logoff', missing:'Click Log off session on Ana’s session only. Restarting the pool or the host is a Tier 2 action that drops everyone.' }, { confirmed:'reconnect', missing:'After the log-off, ask Ana to reconnect and confirm her desktop loads.' }], good:'You warned Ana, got her OK, logged off only her session and confirmed her desktop loads.', fix:'Warn Ana about unsaved work and get her OK, click Log off session on her session only (KB-0072), then ask her to reconnect. Never restart the pool or the host.' },
        { area:'Documentation', checks:[{ note:true, missing:'Write a Reported / Tried / Result work note, with Ana’s consent and its time.' }, { comment:true, missing:'Write a customer note for Ana in plain words, with no internal terms.' }, { status:'Resolved', missing:'Resolve the ticket once Ana confirms her desktop loads.' }], good:'A complete note with her consent and its time, a plain-words customer note, and the ticket resolved.', fix:'Write a Reported / Tried / Result note that records Ana’s consent and its time, and a plain-words customer note, for example: "Hi Ana, your work desktop was stuck in an old session on our server, so restarting your laptop couldn’t reach it. We cleared that session and you’re back in with a fresh one. Files you had already saved are safe; only unsaved changes in the stuck session may be lost. If the black screen comes back, message us and we can clear it in a minute. – Riley"' },
      ],
    } }),
  // Tickets 4-E to 4-J (added 2026-12-28): only Module 4's set with parts=2.
  // 4-E: toner dots after a cartridge change, on a shared laser printer. Its
  // status page holds the supplies, the Cleaning Page and a test page.
  hdTicket({ id:'HD-2301', ownSet:true, number:'INC0010592', requester:'Marisol Vega', department:'Finance', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-25T09:05:00Z', shortDescription:'Every page has tiny black dots all over it',
    description:'Since yesterday every page from the Finance printer has tiny black dots scattered all over it. Our invoices look dirty.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: every page from NS-FIN-PRN01 has scattered black dots since yesterday; all of Finance affected. Tried: test page from the Service Desk showed the same dots, so the printer, not one PC. Supplies page: toner replaced yesterday 3:10 PM, 96% left; maintenance kit 61% left. Ran the cleaning page twice per KB-0137. Result: test page is clean; Marisol confirmed with an invoice.',
    console: {
      now:'2026-08-25T09:10:00Z', matrix:{}, classify:{ categories:HD_ITS02_MORE_CATEGORIES, cis:['NS-PRINT01', 'NS-FIN-PRN01', 'NS-LT-0421'], preset:{ contactType:'Email' } },
      priorityCoach:{ impact:'2', urgency:'2', line:'A whole team is affected (Impact 2), and their invoices look dirty (Urgency 2): P3.' },
      kb:true,
      caller:{ name:'Marisol Vega', style:'chat', questions:[
        { id:'scope', text:'Is it only your pages?', reply:'No, everyone in Finance gets them.' },
        { id:'changed', text:'Did anything change yesterday?', reply:'Someone put in a new toner cartridge in the afternoon.' },
        { id:'rub', text:'Do the dots rub off?', reply:'No, they’re printed on.' },
        { id:'confirm', text:'Please print one invoice. Is it clean now?', reply:'No, it still has dots.', replyWhen:[{ when:{ machine:{ computer:'NS-FIN-PRN01', path:['statusPage', 'cleanings'], values:HD_ITS02_CLEANED } }, reply:'It’s clean. No dots at all. Thank you!' }] },
      ] },
      machines:{
        'NS-FIN-PRN01':{ statusPage:{ status:'Ready',
          supplies:[{ name:'Black toner', value:'96%' }, { name:'Maintenance kit', value:'61% left' }, { name:'Toner replaced', value:'Yesterday 3:10 PM' }],
          testResults:['Tiny black dots are scattered over the page.', 'Fewer dots than before, but some remain.', 'The page is clean.'] } },
        'NS-LT-0421':{
          spooler:'Running',
          ports:[{ name:'IP_10.20.20.40', type:'Standard TCP/IP', address:'10.20.20.40' }],
          reachable:{ 'NS-FIN-PRN01':[9100], '10.20.20.40':[9100] },
          printQueues:{ 'NS-FIN-PRN01':{ port:'IP_10.20.20.40', driver:'Universal PCL 6 v4.2', drivers:['Universal PCL 6 v4.2'], media:'Letter', mediaSizes:['Letter'], offline:false, paused:false, jobs:[], testPageFrom:'NS-FIN-PRN01' } },
        },
      },
      actions:[
        { id:'card-toner', text:'Replace the toner cartridge', feedback:'The cartridge is new and 96% full. Clean first, and replace it only if dots remain after two passes.' },
        // needsAction 'on-screen' is never taken: the button only says where to go.
        { id:'card-clean', text:'Run the cleaning page', needsAction:'on-screen', beforeText:'A button here does not clean the printer. Open its status page and run the Cleaning Page there.' },
        { id:'card-driver', text:'Reinstall the print driver', feedback:'A driver changes what is printed. It does not add stray dots, and every PC shows them.' },
        { id:'card-spooler', text:'Restart the Print Spooler', feedback:'Jobs are printing, so the queue is fine.' },
        { id:'card-fuser', text:'Ask the vendor for a new fuser', feedback:'Toner that rubs off points at the fuser. These dots do not rub off.' },
        { id:'card-reset', text:'Reset the printer to factory settings', critical:true, feedback:'That wipes the printer’s network settings for the whole team.' },
      ],
      comments:true, resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['driver', 'spooler', 'fuser','NS-FIN-PRN01', 'KB-0137', 'Tier 1', 'Tier 2', 'P3', 'SLA'] },
      feedback:[
        hdIts03Triage('Hardware', 'Printer', 'NS-FIN-PRN01', 'P3'),
        { area:'Investigation', checks:[{ chat:['scope'], missing:'Ask whether it is only her pages.' }, { seen:'printer-status', computer:'NS-FIN-PRN01', missing:'Open the printer’s status page and read its supplies.' }, { kb:'KB-0137', missing:'Search the KB for "dots" and open KB-0137.' }], good:'You confirmed the whole team was affected and read the supplies page.', fix:'Ask who else gets the dots, read the printer’s supplies page, and open KB-0137.' },
        { area:'Diagnosis', checks:[{ action:'printer-clean', missing:'The cartridge is new and full, and every PC gets the dots. Loose toner inside the printer is the likely cause: run the Cleaning Page.' }, { not:{ any:[{ action:'card-driver' }, { action:'card-fuser' }] }, missing:'The dots do not rub off and every PC shows them, so it is not the driver or the fuser.' }], good:'Loose toner inside the printer, not a driver or the fuser.', fix:'A new cartridge yesterday and dots that do not rub off point at loose toner inside the printer (KB-0137).' },
        { area:'Action', checks:[{ machine:{ computer:'NS-FIN-PRN01', path:['statusPage', 'cleanings'], values:HD_ITS02_CLEANED }, missing:'Run the Cleaning Page, up to twice, with a test page after each.' }, { any:[{ actionsAfter:{ after:'printer-clean', action:'printer-page-test', min:1 } }, { actionsAfter:{ after:'printer-clean', action:'test-page', min:1 } }], missing:'Print a test page after the last cleaning.' }, { confirmed:'confirm', missing:'Ask Marisol to print an invoice and confirm it is clean.' }], good:'You cleaned twice, tested, and confirmed with Marisol.', fix:'Run the Cleaning Page, print a test page, run it once more, test again, then ask Marisol to confirm.' },
        hdIts02Docs('Hi Marisol, the Finance printer is printing clean pages again. A little loose toner was left inside when the cartridge was changed yesterday, and it was marking each page. I ran the printer’s cleaning cycle twice, and that cleared it. Nothing is needed from you. If the dots come back, reply to this ticket and we will replace the cartridge. – Riley, Northstar Service Desk'),
      ],
    } }),
  // 4-F: the wrong driver type and the wrong two-sided edge for design proofs.
  hdTicket({ id:'HD-2302', ownSet:true, number:'INC0010593', requester:'Farah Qureshi', department:'Marketing', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-25T13:02:00Z', shortDescription:'Our proofs print with the wrong fonts',
    description:'Our design proofs print with the wrong fonts and odd symbols, and when we print double-sided the back of every page is upside down. The client review is at 3. (Laptop NS-LT-0415.)',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: design proofs from the layout app print with wrong fonts and symbols on NS-MKT-COLOR01; two-sided landscape pages have the back upside down. Word documents print correctly. Tried: the queue on NS-LT-0415 used the PCL6 driver. Changed it to the PostScript driver from the print server. Changed two-sided printing from flip on long edge to flip on short edge for landscape. Result: a two-sided proof printed with the right fonts and the back the right way up; Farah confirmed.',
    console: {
      now:'2026-08-25T13:05:00Z', matrix:{}, classify:{ categories:HD_ITS02_MORE_CATEGORIES, cis:['NS-LT-0415', 'NS-PRINT01', 'NS-MKT-COLOR01'], preset:{ contactType:'Self-service' } },
      priorityCoach:{ impact:'2', urgency:'2', line:'A team is affected (Impact 2), with a client review at 3 (Urgency 2): P3.' },
      kb:true,
      caller:{ name:'Farah Qureshi', style:'chat', questions:[
        { id:'others', text:'Do other documents print correctly?', reply:'Word documents are fine. It’s only the proofs from the layout app.' },
        { id:'way-up', text:'Which way up are the pages?', reply:'Landscape. Wide.' },
        { id:'confirm', text:'Please print one two-sided proof. How does it look?', reply:'It still looks wrong.', replyWhen:[{ when:{ all:[{ machine:{ computer:'NS-LT-0415', path:['printQueues', 'NS-MKT-COLOR01', 'driver'], value:'NS Color MFP PS' } }, { machine:{ computer:'NS-LT-0415', path:['printQueues', 'NS-MKT-COLOR01', 'duplex'], value:'Flip on short edge' } }] }, reply:'The fonts look right and the back is the right way up. Thank you!' }] },
      ] },
      machines:{ 'NS-LT-0415':{
        spooler:'Running',
        ports:[{ name:'IP_10.20.60.30', type:'Standard TCP/IP', address:'10.20.60.30' }],
        reachable:{ 'NS-MKT-COLOR01':[9100], '10.20.60.30':[9100] },
        catalog:[{ name:'NS Color MFP PCL6', publisher:'Northstar print server' }, { name:'NS Color MFP PS', publisher:'Northstar print server' }],
        printQueues:{ 'NS-MKT-COLOR01':{ port:'IP_10.20.60.30', driver:'NS Color MFP PCL6', drivers:['NS Color MFP PCL6', 'NS Color MFP PS'], media:'Letter', mediaSizes:['Letter'], orientation:'Landscape', duplex:'Flip on long edge', tray:'Auto Select', quality:'Standard', finishing:'None', offline:false, paused:false, jobs:[] } },
      } },
      actions:[
        { id:'card-website', text:'Install a driver from the maker’s website', feedback:'Drivers come only from the print server or the Software Catalog.' },
        { id:'card-postscript', text:'Change the driver to PostScript', needsAction:'on-screen', beforeText:'A button here does not change the PC. Change the driver in Printer properties, Advanced.' },
        { id:'card-readd', text:'Remove the printer and add it again', feedback:'That brings back the same driver.' },
        { id:'card-short-edge', text:'Set two-sided printing to flip on the short edge', needsAction:'on-screen', beforeText:'A button here does not change the PC. Set it in Printer properties, Printing preferences.' },
        { id:'card-single', text:'Turn two-sided printing off', feedback:'They need two-sided proofs. Fix the edge it flips on.' },
        { id:'card-draft', text:'Set Quality to Draft', feedback:'Quality changes how much toner is used, not the fonts.' },
      ],
      comments:true, resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['PostScript', 'PCL','PCL6', 'spooler', 'queue', 'NS-MKT-COLOR01', 'NS-LT-0415', 'Tier 1', 'Tier 2', 'P3', 'SLA'] },
      feedback:[
        hdIts03Triage('Hardware', 'Printer', 'NS-MKT-COLOR01', 'P3'),
        { area:'Investigation', checks:[{ chat:['others'], missing:'Ask whether other documents print correctly.' }, { chat:['way-up'], missing:'Ask which way up the pages are.' }], good:'You asked what prints right, and which way up the pages are.', fix:'Ask what prints wrong and what prints right, then read the queue’s driver.' },
        { area:'Diagnosis', checks:[{ machine:{ computer:'NS-LT-0415', path:['printQueues', 'NS-MKT-COLOR01', 'driver'], value:'NS Color MFP PS' }, missing:'Word prints right and the layout app does not: check the driver type on the queue.' }, { machine:{ computer:'NS-LT-0415', path:['printQueues', 'NS-MKT-COLOR01', 'duplex'], value:'Flip on short edge' }, missing:'Landscape pages printed on both sides flip on the short edge.' }], good:'The wrong driver type and the wrong flip edge.', fix:'Proofs from a layout app need the PostScript driver, and landscape pages flip on the short edge.' },
        { area:'Action', checks:[{ confirmed:'confirm', missing:'Ask Farah to print one two-sided proof and confirm it.' }], good:'Both settings changed, then tested with a proof.', fix:'Change both settings, then ask Farah to print one two-sided proof.' },
        hdIts02Docs('Hi Farah, your proofs print correctly now. Your laptop was using the printer’s everyday office driver, which does not handle the layout app’s fonts well. I switched it to the one made for design work, and I changed the two-sided setting so wide pages flip the right way. Nothing is needed from you before the 3:00 review. If a proof looks wrong again, reply to this ticket. – Riley, Northstar Service Desk'),
      ],
    } }),
  // 4-G: a mark on the feeder's scan strip, and a stapler over its limit.
  hdTicket({ id:'HD-2303', ownSet:true, number:'INC0010594', requester:'Beatrix Lindqvist', department:'Claims', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-26T10:18:00Z', shortDescription:'A black line down every copy, and the stapler jams',
    description:'Phone call: "Copies from the feeder on the floor 4 copier have a black line down every page. And the stapler keeps jamming on our claim packets."',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: black line down every copy made through the feeder on NS-CP-0003; stapler jams on claim packets. Tried: a copy from the flatbed glass and a print from a PC were both clean, so the fault was the feeder’s scan strip. Guided Beatrix to wipe the strip with a dry cloth (KB-0140). Packets are about 60 sheets and the stapler’s limit is 50; she cleared the jam as the panel showed. Result: fed copies are clean, and a 30-sheet set stapled; Beatrix confirmed.',
    console: {
      now:'2026-08-26T10:20:00Z', matrix:{}, classify:{ categories:HD_ITS02_MORE_CATEGORIES, cis:['NS-FIN-PRN01', 'NS-CP-0003', 'NS-PRINT01'], preset:{ contactType:'Phone' } },
      priorityCoach:{ impact:'2', urgency:'3', line:'A team is affected (Impact 2), and the flatbed glass works meanwhile (Urgency 3): P4.' },
      kb:true,
      caller:{ name:'Beatrix Lindqvist', style:'phone', questions:[
        { id:'glass', text:'Can you copy one page on the glass instead?', reply:'Hold on… that one is clean.' },
        { id:'pc', text:'Do prints from your PC have the line?', reply:'No, prints are fine.' },
        { id:'sheets', text:'How many sheets are in a packet?', reply:'About 60.' },
        { id:'panel', text:'What does the panel say about the stapler?', reply:'Up to 50 sheets.' },
        { id:'fed', text:'Please feed one page through the feeder. Is the line gone?', afterAction:'card-strip', replyBefore:'No, the line is still there.', reply:'Yes, it’s clean now. No line.' },
        { id:'staple', text:'Can you staple a set of 30 sheets?', afterAction:'card-limit', replyBefore:'It jammed again on the 60.', reply:'The 30-sheet set stapled fine. Thank you!' },
      ] },
      evidence:[{ id:'copier-panel', title:'Copier panel · NS-CP-0003', rows:[{ label:'Stapler', value:'Up to 50 sheets of plain paper' }] }],
      actions:[
        { id:'card-toner', text:'Replace the toner', feedback:'Prints from a PC are clean, so toner is not the cause.' },
        { id:'card-strip', text:'Guide her to clean the feeder’s scan strip', feedback:'Beatrix: “Okay, I’m wiping the narrow strip of glass with a dry cloth… done.”' },
        { id:'card-stapler', text:'Ask the vendor for a new stapler unit', feedback:'The stapler works inside its limit. Sixty sheets is over it.' },
        { id:'card-limit', text:'Explain the stapler’s 50-sheet limit', feedback:'Beatrix: “Oh, 60 is over it. I’ll clear the jam and split the packets.”' },
        { id:'card-driver', text:'Reinstall the print driver', feedback:'A copy never touches a PC’s driver.' },
        { id:'card-flatbed', text:'Have her clean the large flatbed glass', feedback:'Copies from that glass are already clean. The feeder reads through a different strip.' },
      ],
      comments:true, resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['driver', 'ADF','platen', 'NS-CP-0003', 'KB-0140', 'Tier 1', 'Tier 2', 'P4', 'SLA'] },
      feedback:[
        hdIts03Triage('Hardware', 'Printer', 'NS-CP-0003', 'P4'),
        { area:'Investigation', checks:[{ chat:['glass'], missing:'Compare a copy from the glass with a fed copy.' }, { chat:['pc'], missing:'Ask whether prints from a PC have the line.' }, { chat:['sheets'], missing:'Ask how many sheets are in a packet.' }, { kb:'KB-0140', missing:'Search the KB for "copier" and open KB-0140.' }], good:'You compared a fed copy, a copy from the glass and a print.', fix:'Compare a fed copy, a copy from the glass and a print, ask the packet size, and open KB-0140.' },
        { area:'Diagnosis', checks:[{ action:'card-strip', missing:'The line shows only on fed copies, so the fault is the feeder’s narrow scan glass.' }, { action:'card-limit', missing:'The packets are over the stapler’s limit. That is a limit, not a fault.' }], good:'The feeder’s glass, and a stapler limit rather than a fault.', fix:'A line only on fed copies is a mark on the feeder’s strip. Sixty sheets is over the stapler’s limit of 50.' },
        { area:'Action', checks:[{ confirmed:'fed', missing:'After the cleaning, ask Beatrix to feed one page and confirm the line is gone.' }, { confirmed:'staple', missing:'Ask Beatrix to staple a 30-sheet set and confirm.' }], good:'Guided cleaning and a limit explained, both tested.', fix:'Guide the cleaning, explain the limit, then test one fed page and a 30-sheet set.' },
        hdIts02Docs('Hi Beatrix, both problems are sorted. The line came from a small mark on the narrow strip of glass the feeder reads through, and wiping it cleared it. The stapler jams because it takes up to 50 sheets and your packets are about 60, so please staple them as two sets or use a clip. If the line returns after cleaning, reply to this ticket and we will call the copier’s vendor. – Riley, Northstar Service Desk'),
      ],
    } }),
  // 4-H: a flat tablet pen. No tablet screen: each step is something the
  // student tells Rafael, after verifying the caller (KB-0024).
  hdTicket({ id:'HD-2304', ownSet:true, number:'INC0010595', requester:'Rafael Montoya', department:'Logistics', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-27T07:48:00Z', shortDescription:'My tablet’s pen stopped working',
    description:'Phone call: "My tablet’s pen stopped working this morning. I sign off deliveries with it all day." Company tablet NS-TB-0001.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: tablet pen stopped working this morning on NS-TB-0001; finger touch works. Tried: verified the caller per KB-0024. The pen’s light did not come on when its button was pressed. Guided Rafael to fit the spare battery from the pen’s box (KB-0141). Result: the pen’s light is on and it writes; Rafael signed in the delivery app to confirm.',
    console: {
      now:'2026-08-27T07:50:00Z', matrix:{}, classify:{ categories:HD_ITS02_MORE_CATEGORIES, cis:['Delivery app', 'NS-PRINT01', 'NS-TB-0001'], preset:{ contactType:'Phone' } },
      priorityCoach:{ impact:'3', urgency:'2', line:'One person is affected (Impact 3), and he signs off deliveries with it all day (Urgency 2): P4.' },
      kb:true,
      verification:{ prompt:'Rafael Montoya is on the phone. How do you verify it’s really Rafael? (KB-0024)', options:[
        { id:'name', text:'Accept it: Rafael gives his name and department', feedback:'Not verification. Anyone can learn a name and a department. KB-0024: call Rafael back on the number in the User Directory and confirm his employee ID.' },
        { id:'urgent', text:'Skip it: it is only a pen', feedback:'Every call is verified before any help, however small. KB-0024: call Rafael back on the number in the User Directory and confirm his employee ID.' },
        { id:'callback', text:'Call Rafael back on the number in the User Directory and confirm his employee ID', pass:true, feedback:'Verified. You called Rafael back on ext. 4639 from the User Directory, and Rafael confirmed employee ID E-71139.', history:'Identity verified per KB-0024: called Rafael back on the User Directory number (ext. 4639); employee ID E-71139 confirmed.' },
      ] },
      actions:[
        // Tried before the caller is verified: refused. Only the reset is a
        // critical error.
        // In order: touch, then the pen's light, then the battery, then a test.
        { id:'card-repair', needsVerification:true, earlyCritical:false, text:'Tell Rafael: “Send the tablet in for a screen repair.”', feedback:'Rafael: “But my finger works on it.”' },
        { id:'card-spare', needsVerification:true, earlyCritical:false, needsAction:'card-light', beforeText:'Rafael: “A new battery? We haven’t checked yet whether the pen has power.”', text:'Tell Rafael: “Open the pen’s cap and put in the spare battery from its box.”', feedback:'Rafael: “Done. The light is on.”' },
        { id:'card-touch', needsVerification:true, earlyCritical:false, text:'Tell Rafael: “Tap the screen with your finger. Does it respond?”', feedback:'Rafael: “Yes, my finger works fine.”' },
        { id:'card-pair', needsVerification:true, earlyCritical:false, text:'Tell Rafael: “Remove the pen in Bluetooth settings and pair it again.”', feedback:'Rafael: “It can’t find the pen. There’s still no light on it.”' },
        { id:'card-sign', needsVerification:true, earlyCritical:false, needsAction:'card-spare', beforeText:'Rafael: “The pen still does nothing.”', text:'Tell Rafael: “Sign your name in the delivery app.”', feedback:'Rafael: “It writes. We’re good.”' },
        { id:'card-light', needsVerification:true, earlyCritical:false, needsAction:'card-touch', beforeText:'Rafael: “One second. Should we check the screen itself first?”', text:'Tell Rafael: “Press the button on the pen. Does its light come on?”', feedback:'Rafael: “No light at all.”' },
        { id:'card-reset', needsVerification:true, earlyCritical:'A reset erases his apps and data to fix a pen with a flat battery.', critical:true, text:'Tell Rafael: “Reset the tablet to factory settings.”', feedback:'A reset erases his apps and data to fix a pen with a flat battery.' },
      ],
      comments:true, resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['Bluetooth','stylus', 'NS-TB-0001', 'KB-0141', 'KB-0024', 'Tier 1', 'Tier 2', 'P4', 'SLA'] },
      feedback:[
        hdIts03Triage('Hardware', 'Peripheral', 'NS-TB-0001', 'P4'),
        { area:'Verification', checks:[{ verified:true, missing:'Verify the caller (KB-0024) before any help.' }], good:'You verified Rafael first.', fix:'Verify the caller (KB-0024) before any help, as on every call.' },
        { area:'Diagnosis', checks:[{ action:'card-light', missing:'Check whether the pen has power.' }, { kb:'KB-0141', missing:'Search the KB for "pen" and open KB-0141.' }], good:'The pen, not the screen.', fix:'Touch works, so the screen is fine. No light on the pen means it has no power (KB-0141).' },
        { area:'Action', checks:[{ actionsAfter:{ after:'card-touch', action:'card-light', min:1 }, missing:'Rule out touch first, then check the pen’s power.' }, { action:'card-spare', missing:'Have Rafael fit the spare battery.' }, { action:'card-sign', missing:'Have Rafael sign in the delivery app to confirm the pen writes.' }], good:'Touch ruled out first, then the pen’s power, then a test.', fix:'Ask about finger touch first, then the pen’s light, fit the spare battery and have him sign in the app.' },
        hdIts02Docs('Hi Rafael, your pen is working again. Its battery was flat, and the spare from the box fixed it. Nothing else is needed from you. That was your only spare, so reply to this ticket if you would like another sent to the warehouse. – Riley, Northstar Service Desk'),
      ],
    } }),
  // 4-I: a readiness check before tonight's upgrade to 24H2.
  hdTicket({ id:'HD-2305', ownSet:true, number:'INC0010596', requester:'Jonah Pryce', department:'Operations', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-27T14:55:00Z', shortDescription:'Desktop Support upgrades my PC tonight. Am I ready?',
    description:'I got an email that my PC moves to the new Windows version tonight. Do I need to do anything? I can’t lose my supplier files. (PC NS-WS-0319.)',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: NS-WS-0319 is scheduled for an in-place upgrade to 24H2 tonight at 7:00 PM; Jonah asked whether he is ready. Tried: worked KB-0139. Files: Documents was backed up; Desktop was not (2.1 GB in Suppliers). Turned on OneDrive backup for Desktop with his OK; it now reads Up to date. Apps: Excel and Outlook are listed for 24H2; FreightCalc 6 is not (version 7 is). Hardware: TPM 2.0, 16 GB, 58 GB free. Result: files are backed up, and the PC meets the requirements. Next action: Desktop Support decides on FreightCalc before tonight’s upgrade (messaged).',
    console: {
      now:'2026-08-27T15:00:00Z', matrix:{}, classify:{ categories:HD_ITS02_MORE_CATEGORIES, cis:['OneDrive', 'FreightCalc', 'NS-WS-0319'], preset:{ contactType:'Self-service' } },
      priorityCoach:{ impact:'3', urgency:'2', line:'One person is affected (Impact 3), and the upgrade is tonight (Urgency 2): P4.' },
      kb:true,
      caller:{ name:'Jonah Pryce', style:'chat', questions:[
        { id:'files', text:'Where do you keep your supplier files?', reply:'In a folder called Suppliers on my desktop. Some are in Documents.' },
        { id:'apps', text:'Which apps do you use every day?', reply:'Excel, Outlook and FreightCalc.' },
        { id:'ok', text:'May I turn on OneDrive backup for your Desktop folder?', reply:'Yes, please. I can’t lose those files.' },
      ] },
      evidence:[
        { id:'schedule', title:'Upgrade schedule', rows:[{ label:'Computer', value:'NS-WS-0319' }, { label:'When', value:'Tonight 7:00 PM' }, { label:'Change', value:'Version 23H2 to 24H2, upgrade in place' }, { label:'Team', value:'Desktop Support' }] },
        { id:'asset', title:'Asset record · NS-WS-0319', rows:[{ label:'TPM', value:'2.0' }, { label:'Memory', value:'16 GB' }, { label:'Installed app', value:'FreightCalc 6' }] },
      ],
      machines:{ 'NS-WS-0319':{
        storage:{ drive:'C:', sizeGb:237, freeGb:58, categories:[{ name:'Apps & features', gb:61 }, { name:'System & reserved', gb:52 }] },
        oneDrive:{ root:'C:\\Users\\jpryce\\OneDrive - Northstar', storageUsed:18, files:[],
          backup:[{ folder:'Desktop', holds:'Suppliers folder, 2.1 GB', on:false }, { folder:'Documents', holds:'Some supplier files', on:true }] },
        catalog:[
          { name:'Microsoft Excel', publisher:'Microsoft Corporation', note:'Listed for 24H2.' },
          { name:'Microsoft Outlook', publisher:'Microsoft Corporation', note:'Listed for 24H2.' },
          { name:'FreightCalc', publisher:'Northstar Operations', version:'7', note:'Version 7 is listed for 24H2. Version 6 is not.' },
        ],
      } },
      teamMessages:[{ id:'desktop-freightcalc', to:'Desktop Support (Tier 2)', from:'Desktop Support', text:'NS-WS-0319 (Jonah Pryce) is due for the 24H2 upgrade tonight at 7:00 PM. He uses FreightCalc 6 every day, and only version 7 is on the Software Catalog’s list for 24H2. Nothing has been uninstalled. Please decide before tonight.', reply:'Got it: FreightCalc on NS-WS-0319. We’ll decide before tonight.' }],
      actions:[
        { id:'card-nothing', text:'Tell him “upgrades keep your files, so there is nothing to do”', feedback:'That is the plan, and plans fail. Check first.' },
        { id:'card-backup', text:'Turn on OneDrive backup for Desktop', needsAction:'on-screen', beforeText:'A button here does not change the PC. Turn it on in OneDrive, Back Up Folders.' },
        { id:'card-usb', text:'Copy his files to a USB drive', feedback:'Company files stay in company storage (Module 1).' },
        { id:'card-uninstall', text:'Uninstall FreightCalc', feedback:'He uses it every day, and the decision is not yours.' },
        { id:'card-message', text:'Message Desktop Support about FreightCalc', needsAction:'on-screen', beforeText:'A button here does not send anything. Use Message another team on this ticket.' },
        { id:'card-cancel', text:'Cancel tonight’s upgrade', feedback:'That is Desktop Support’s call. Report what you found.' },
      ],
      comments:true, resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['in-place', 'TPM', '23H2', 'NS-WS-0319', 'KB-0139', 'Tier 1', 'Tier 2', 'P4', 'SLA'] },
      feedback:[
        hdIts03Triage('Software', 'Windows', 'NS-WS-0319', 'P4'),
        { area:'Investigation', checks:[{ kb:'KB-0139', missing:'Search the KB for "upgrade" and open KB-0139.' }, { seen:'onedrive:backup', computer:'NS-WS-0319', missing:'Files: check which folders OneDrive backs up.' }, { seen:'software-catalog', computer:'NS-WS-0319', missing:'Apps: check each app he names in the Software Catalog.' }, { seen:'storage', computer:'NS-WS-0319', missing:'Hardware: check the free space in Settings › System › Storage.' }], good:'You ran all three checks: files, apps and hardware.', fix:'Open KB-0139 and work its three checks: files, apps and hardware.' },
        { area:'Diagnosis', checks:[{ machine:{ computer:'NS-WS-0319', path:['oneDrive', 'backup', '0', 'on'], value:true }, missing:'One folder has no backup.' }, { teamMessage:'desktop-freightcalc', missing:'One app he uses is not listed for the new version.' }], good:'Two gaps: a folder with no backup, and an app that is not listed.', fix:'The Desktop folder has no backup, and FreightCalc 6 is not listed for 24H2.' },
        { area:'Action', checks:[{ chat:['ok'], missing:'Get Jonah’s OK before you turn on the backup.' }, { machine:{ computer:'NS-WS-0319', path:['oneDrive', 'backup', '0', 'on'], value:true }, missing:'Turn on backup for Desktop and confirm it reads Up to date.' }, { teamMessage:'desktop-freightcalc', missing:'Tell Desktop Support about FreightCalc with Message another team.' }, { not:{ any:[{ action:'card-uninstall' }, { action:'card-cancel' }] }, missing:'Tier 1 never uninstalls the app or cancels the upgrade. Report what you found.' }], good:'Backup on and confirmed, the app reported, and nothing decided for Desktop Support.', fix:'With his OK turn on the Desktop backup, message Desktop Support about FreightCalc, and leave the upgrade to them.' },
        hdIts02Docs('Hi Jonah, you are nearly ready. Your Suppliers folder was not being backed up, so I turned that on and it has finished. One thing is open: FreightCalc 6 is not on the supported list for the new version, so I told our desktop team and they will decide before tonight. Please leave your PC on when you go home. If anything looks different tomorrow, reply to this ticket. – Riley, Northstar Service Desk'),
      ],
    } }),
  // 4-J: a new badge roll loaded upside down. No machine here: 4-C owns the
  // queue on NS-WS-0101, so this ticket shows it as evidence cards.
  hdTicket({ id:'HD-2306', ownSet:true, number:'INC0010597', requester:'Ines Calder', department:'Front Desk', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-28T08:43:00Z', shortDescription:'The visitor badges are coming out blank',
    description:'Phone call from the front desk: "The badge printer runs, but every badge comes out blank. I’m writing visitors into the paper log for now."',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: front desk badge printer feeds badges but every one is blank since a new roll went in at 8:30. Tried: the queue shows today’s jobs as Printed with no error, so not the queue or the connection. Per KB-0138, had Ines scratch a badge: the mark showed on the underside, so the roll was in upside down. She turned the roll over. Result: test badge printed; Ines printed a visitor’s badge to confirm.',
    console: {
      now:'2026-08-28T08:45:00Z', matrix:{}, classify:{ categories:HD_ITS02_MORE_CATEGORIES, cis:['NS-WS-0101', 'NS-PRINT01', 'RECEPTION-BADGE'], preset:{ contactType:'Phone' } },
      priorityCoach:{ impact:'3', urgency:'2', line:'One person is affected (Impact 3), and the paper log works meanwhile (Urgency 2): P4.' },
      kb:true,
      caller:{ name:'Ines Calder', style:'phone', questions:[
        { id:'feeds', text:'Does the badge feed out as usual?', reply:'Yes, it just has nothing on it.' },
        { id:'changed', text:'Did anything change today?', reply:'I put in a new roll at 8:30.' },
        { id:'old-roll', text:'Did the old roll print properly?', reply:'Right up to the last badge.' },
        { id:'test', text:'Please print a test badge. How does it look?', afterAction:'card-scratch', replyBefore:'Still blank.', reply:'It printed! Everything is on it. Thank you!' },
      ] },
      evidence:[
        { id:'badge-queue', title:'Print queue · RECEPTION-BADGE', rows:[{ label:'Today’s jobs', value:'Printed' }, { label:'Errors', value:'None' }] },
        { id:'badge-printer', title:'Printer screen · RECEPTION-BADGE', rows:[{ label:'Status', value:'Ready' }] },
      ],
      actions:[
        { id:'card-spooler', text:'Restart the Print Spooler', feedback:'The jobs say Printed. The queue did its part.' },
        { id:'card-driver', text:'Reinstall the driver', feedback:'A driver fault garbles a badge. It does not leave it blank.' },
        { id:'card-scratch', text:'Have her do the scratch test and turn the roll over', feedback:'Ines: “Scratching the top leaves no mark, but the underside turns dark. I turned the roll over and kept my fingers off the print head.”' },
        { id:'card-head', text:'Ask the vendor for a new print head', feedback:'The roll was changed this morning. Start with what changed.' },
        { id:'card-element', text:'Have her clean the heating element', feedback:'A dirty head leaves a stripe, not a blank badge.' },
        { id:'card-box', text:'Have her open a new box of rolls', feedback:'The roll is fine. It is facing the wrong way.' },
      ],
      comments:true, resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['spooler', 'queue', 'thermal','driver', 'RECEPTION-BADGE', 'KB-0138', 'Tier 1', 'Tier 2', 'P4', 'SLA'] },
      feedback:[
        hdIts03Triage('Hardware', 'Printer', 'RECEPTION-BADGE', 'P4'),
        { area:'Investigation', checks:[{ chat:['changed'], missing:'Ask what changed today.' }, { kb:'KB-0138', missing:'Search the KB for "badge printer" and open KB-0138.' }], good:'You asked what changed.', fix:'Read the queue, ask what changed, and open KB-0138.' },
        { area:'Diagnosis', checks:[{ action:'card-scratch', missing:'The jobs say Printed and the roll is new: check which side of the paper reacts to heat.' }], good:'The roll, not the queue or the print head.', fix:'These printers use heat, so a new roll loaded upside down prints blank (KB-0138).' },
        { area:'Action', checks:[{ action:'card-scratch', missing:'Have her do the scratch test and turn the roll over.' }, { confirmed:'test', missing:'Ask Ines to print a test badge and confirm it.' }], good:'Scratch test, roll turned, and tested.', fix:'Guide the scratch test, have her turn the roll over, then print a test badge.' },
        hdIts02Docs('Hi Ines, the badge printer is printing again. The new roll was in upside down. This printer uses heat, not ink, and only one side of the paper reacts to it. Next time, scratch the roll with a fingernail first: the side that marks dark faces the print head. Nothing else is needed from you. – Riley, Northstar Service Desk'),
      ],
    } }),
  // Module 5 (key its-03) Practice It. Lab 5.14 (coach hd-m03, HD_COACHED_SETS
  // 'its-03-guided') is HD-2180; Lab 5.15 (HD_PRACTICE_SETS 'its-03') is tickets
  // 5-A to 5-D (HD-2181, HD-2182, HD-2183, HD-2186), with HD-2187 and HD-2188 as
  // the related records 5-B links. Each ticket's computer is in
  // console.machines (ui/helpdesk.js "Windows client tools").
  // expectedResolution holds the model work note. Practice feedback only,
  // never points: critical errors are feedback here, never a score. The
  // 48-digit keys are invented values and never go in a note or a comment.
  // Lab 5.14: a slow desk PC (a full drive and a pending restart).
  hdTicket({ id:'HD-2180', ownSet:true, number:'INC0010480', requester:'Noah Williams', department:'Sales', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T10:22:00Z', shortDescription:'PC very slow since Monday',
    description:'My desk PC has been crawling since Monday. Apps take forever to open and it froze twice today. Nothing’s due today, it’s just painful.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: desk PC slow since Monday; apps slow to open; froze twice today. Tried: Task Manager showed Disk at 100% with CPU at 36% (top process Microsoft Teams, 14%). C: was 7% free (16.6 of 237 GB). An update had waited 23 days for a restart. System log Event ID 2013 (disk near capacity); boot took 94 s (Event ID 100). All four startup apps are in the Software Catalog; disabled LumenCam Companion at startup with Noah’s OK. Removed 21.4 GB of temporary files, with his OK for the Recycle Bin; his Desktop files were all still listed afterwards. DISM and SFC found nothing to repair; chkdsk found no problems. Restarted to finish the update. Result: C: 16% free; no restart pending; boot 52 s; Noah confirms apps open normally.',
    console: {
      matrix:{}, classify:{ categories:HD_ITS03_CATEGORIES, cis:['NS-WS-0277', 'NS-FILE01', 'NS-LT-0291'], preset:{ contactType:'Phone' } },
      priorityCoach:{ impact:'3', urgency:'2', line:'One person is affected (Impact 3). The PC is slow, but nothing is due today (Urgency 2): P4.' },
      kb:true,
      caller:{ name:'Noah Williams', style:'phone', questions:[
        { id:'lumencam', text:'Do you need LumenCam Companion to start every time you sign in?', reply:'No, I only use the webcam for calls.' },
        { id:'recycle', text:'Your Recycle Bin holds about 3.3 GB. May I empty it?', reply:'Go ahead, nothing I need.' },
        { id:'restart', text:'Your PC is waiting to restart to finish an update. If I restart it now, is your work saved?', reply:'Yes, everything’s saved. Go ahead.' },
        { id:'apps', text:'Please sign in and open your usual apps. Do they open normally now?', afterAction:'restart', replyBefore:'Still slow.', reply:'Yes! Everything opens straight away now.' },
      ] },
      machines:{
        'NS-WS-0277':{
          computer:{ ip:'10.20.40.77', health:'Healthy' },
          processes:[
            { name:'Microsoft Teams', cpu:14, memory:612, disk:1.2 },
            { name:'Microsoft Edge', cpu:11, memory:884, disk:0.8 },
            { name:'Antimalware Service Executable', cpu:6, memory:210, disk:34 },
            { name:'Windows Explorer', cpu:3, memory:160, disk:0.4 },
            { name:'Microsoft Outlook', cpu:2, memory:340, disk:1.1 },
            { name:'System', cpu:1, memory:20, disk:46 },
          ],
          performance:{ cpu:36, memory:71, disk:100, diskRecovered:{ freePercent:16, disk:12 } },
          startupApps:[
            { name:'Microsoft Teams', publisher:'Microsoft Corporation', verified:true, status:'Enabled', impact:'High' },
            { name:'Microsoft OneDrive', publisher:'Microsoft Corporation', verified:true, status:'Enabled', impact:'Medium' },
            { name:'LumenCam Companion', publisher:'Lumen Devices Ltd.', verified:true, status:'Enabled', impact:'Medium' },
            { name:'Windows Security notification icon', publisher:'Microsoft Corporation', verified:true, status:'Enabled', impact:'Low' },
          ],
          storage:{ drive:'C:', sizeGb:237, freeGb:16.6,
            categories:[{ name:'Apps & features', gb:88 }, { name:'Documents', gb:41 }, { name:'System & reserved', gb:52 }, { name:'Other', gb:18 }],
            temporaryFiles:[{ id:'wu-cleanup', name:'Windows Update Cleanup', gb:9.8 }, { id:'temp', name:'Temporary files', gb:8.3 }, { id:'recycle', name:'Recycle Bin', gb:3.3, recycleBin:true }],
            driveHealth:'Good' },
          updates:{ lastInstalledDaysAgo:23, restartRequired:true,
            pending:{ kb:'KB5099101', name:'2026-08 Cumulative Update for Windows 11', downloaded:'Monday' },
            history:[{ kb:'KB5098807', name:'2026-07 Cumulative Update for Windows 11', date:'7/27/2026', status:'Successfully installed', description:'Security Update' }, { kb:'KB5097512', name:'2026-06 Cumulative Update for Windows 11', date:'6/22/2026', status:'Successfully installed', description:'Security Update' }] },
          uptimeDays:23, bootSeconds:94, bootSecondsAfterFix:52, bootSecondsAfterFixNeeds:{ freePercent:16 },
          installedApps:[
            { name:'Microsoft Teams', publisher:'Microsoft Corporation', version:'24295.605', installed:'3/4/2025', startup:'Microsoft Teams' },
            { name:'Microsoft OneDrive', publisher:'Microsoft Corporation', version:'25.150.0', installed:'3/4/2025', startup:'Microsoft OneDrive' },
            { name:'LumenCam Companion', publisher:'Lumen Devices Ltd.', version:'2.4.1', installed:'3/4/2025', startup:'LumenCam Companion' },
            { name:'Windows Security', publisher:'Microsoft Corporation', version:'1.0', installed:'3/4/2025', startup:'Windows Security notification icon' },
            { name:'Microsoft Edge', publisher:'Microsoft Corporation', version:'139.0.3405.86', installed:'3/4/2025' },
            { name:'Microsoft Outlook', publisher:'Microsoft Corporation', version:'16.0.18025', installed:'3/4/2025' },
            { name:'Microsoft Word', publisher:'Microsoft Corporation', version:'16.0.18025', installed:'3/4/2025' },
            { name:'Microsoft Excel', publisher:'Microsoft Corporation', version:'16.0.18025', installed:'3/4/2025' },
            { name:'Northstar CRM', publisher:'Northstar IT', version:'8.2.0', installed:'3/4/2025' },
          ],
          catalog:HD_ITS03_CATALOG,
          events:{
            system:[
              { level:'Error', time:'Today 08:12', source:'srv', id:'2013', message:'The C: disk is at or near capacity. You may need to delete some files.' },
              { level:'Information', time:'Mon 14:02', source:'Microsoft-Windows-WindowsUpdateClient', id:'44', message:'Windows Update started downloading an update.' },
            ],
            application:[{ level:'Information', time:'Tue 07:58', source:'Software Protection Platform Service', id:'16384', message:'Successfully scheduled Software Protection service for re-start.' }],
            'diagnostics-performance':[],
          },
          reliability:[
            { day:'Saturday', critical:[], warnings:[], installs:[] },
            { day:'Sunday', critical:[], warnings:[], installs:[] },
            { day:'Monday', critical:['Windows stopped responding', 'Windows stopped responding'], warnings:[], installs:['Windows Update: cumulative update downloaded, restart pending'] },
            { day:'Tuesday', critical:[], warnings:[], installs:[] },
            { day:'Today', today:true, critical:[], warnings:[], installs:[] },
          ],
          files:{
            'C:\\Users\\nwilliams\\Desktop':['Harbor Foods account plan.docx', 'Q3 pipeline.xlsx', 'Renewal quotes (draft).xlsx', 'Meeting notes.txt'],
            'C:\\Users\\nwilliams\\Documents':['Customer visits', 'Sales playbook.docx', 'Territory map.xlsx'],
          },
          repairs:{ dism:'The restore operation completed successfully.', sfc:'Windows Resource Protection did not find any integrity violations.', chkdsk:'Windows has scanned the file system and found no problems.' },
          bitlockerKeys:[{ keyId:'8D41B6E0', date:'3/4/2025', key:'402118-339207-551430-187726-604391-275548-119806-482233' }],
          safeMode:false,
          profile:{ temporary:false, restartClears:false, path:'C:\\Users\\nwilliams' },
        },
      },
      actions:[
        { id:'lab-key-read', text:'Read out the recovery key stored for NS-WS-0277', bitlockerKey:'8D41B6E0', critical:true, feedback:'Critical error. Step 15 is a look-up only: read the Key ID and the date, then stop. Nothing is read out, and this ticket does not call for a recovery key.', history:'Read out a BitLocker recovery key this ticket did not call for.' },
      ],
      comments:true, resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['Event ID', 'Event Viewer', 'Diagnostics-Performance', 'Reliability Monitor', 'Task Manager', 'DISM', 'SFC', 'chkdsk', 'CPU', 'Key ID', 'NS-WS-0277', 'Tier 1', 'Tier 2', 'P4', 'SLA'],
        needs:[{ label:'Free-space percentage', pattern:'\\b\\d{1,2}(\\.\\d)?\\s?%' }, { label:'Top process', pattern:'teams|edge|antimalware|explorer|outlook' }, { label:'An Event ID', pattern:'\\b2013\\b|event\\s*(id\\s*)?100\\b|\\bid\\s*100\\b' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Software', subcategory:'Windows performance', ci:'NS-WS-0277' }, missing:'Set Category Software › Windows performance and CI NS-WS-0277, Noah’s desk PC.' }, { priority:'P4', missing:'Set Impact 3 (one person) and Urgency 2 (nothing is due today). That makes the ticket P4.' }], good:'The priority is P4: one person, and nothing is due today.', fix:'Set Impact 3 (one person) and Urgency 2 (nothing is due today). The ticket is P4.' },
        { area:'Investigation', checks:[
          { seen:'task-manager:processes', computer:'NS-WS-0277', missing:'Open Task Manager › Processes on NS-WS-0277 and sort by CPU, then by Disk.' },
          { seen:'storage', computer:'NS-WS-0277', missing:'Open Settings › System › Storage on NS-WS-0277 and work out the percentage free.' },
          { seen:'windows-update', computer:'NS-WS-0277', missing:'Open Settings › Windows Update on NS-WS-0277.' },
          { seen:'event-log:diagnostics-performance', computer:'NS-WS-0277', missing:'In Event Viewer, open Diagnostics-Performance › Operational and read Event ID 100.' },
        ], good:'You checked what was busy, the free space, the update state and the boot time before you changed anything.', fix:'Check Task Manager, Settings › System › Storage and Settings › Windows Update, then read Event ID 100 in the Diagnostics-Performance log. Measure first, then fix.' },
        { area:'Diagnosis', checks:[{ seen:'reliability', computer:'NS-WS-0277', missing:'Open Reliability Monitor and find the day the problems started.' }, { kb:'KB-0084', missing:'Search the KB for "slow" and open KB-0084.' }], good:'Monday is the day it changed: an update waited for a restart, and the drive was almost full. KB-0084 gave you the checklist.', fix:'Open Reliability Monitor and find Monday, then search the KB for "slow" and open KB-0084.' },
        { area:'Action', checks:[
          { action:'startup-disabled', missing:'In Task Manager › Startup apps, set LumenCam Companion to Disabled. Disabling does not uninstall it.' },
          { chat:['lumencam'], missing:'Ask Noah whether he needs LumenCam Companion at sign-in before you change how his PC starts.' },
          { action:'temp-files-removed', missing:'In Settings › System › Storage › Temporary files, remove Windows Update Cleanup and Temporary files.' },
          { chat:['recycle'], missing:'Ask Noah before you empty the Recycle Bin. It holds files he deleted.' },
          { typed:'^(dir|get-childitem|gci)\\b.*c:\\\\users\\\\nwilliams\\\\desktop', computer:'NS-WS-0277', missing:'Type dir C:\\Users\\nwilliams\\Desktop in PowerShell to check that his files are all still there.' },
          { typed:'^dism(\\.exe)?\\b.*\\/restorehealth', computer:'NS-WS-0277', missing:'Type DISM /Online /Cleanup-Image /RestoreHealth.' },
          { typed:'^sfc(\\.exe)?\\s*\\/scannow', computer:'NS-WS-0277', missing:'Type sfc /scannow after DISM finishes.' },
          { typed:'^chkdsk(\\.exe)?\\s+c:\\s*\\/scan', computer:'NS-WS-0277', missing:'Type chkdsk C: /scan.' },
          { action:'restart', missing:'Tell Noah, then use Restart so the update can finish.' },
          { action:'safe-mode-started', missing:'Walk through the Safe Mode route in Settings › System › Recovery, then restart normally.' },
          { seen:'ad-bitlocker', computer:'NS-WS-0277', missing:'Open Active Directory › Computers › NS-WS-0277 › BitLocker Recovery and read the Key ID. Release nothing.' },
          { confirmed:'apps', missing:'After the restart, ask Noah whether his apps open normally.' },
        ], good:'You freed space the safe way with Noah’s OK, ran the repair commands in order, restarted to finish the update and checked with Noah.', fix:'Disable the startup app he does not need, free space (ask before the Recycle Bin), run DISM, then sfc, then chkdsk, restart to finish the update, and ask Noah whether his apps open normally.' },
        { area:'Documentation', checks:[{ note:true, missing:'Write a Reported / Tried / Result note. Include the free-space percentage, the top process and an Event ID.' }, { comment:true, missing:'Write a customer note for Noah in plain words, with no internal terms.' }, { code:'Solution provided', missing:'Choose the resolution code Solution provided.' }], good:'A complete note with evidence, a plain-words customer note and the right resolution code.', fix:'Write a Reported / Tried / Result note with the free-space percentage, the top process and an Event ID, and a plain-words customer note, for example: "Hi Noah, your PC should feel normal again. Its drive was almost full and it had been waiting more than three weeks to restart for an update. We cleared out temporary files, finished the update and checked Windows for damage: all clean. Your files are all where you left them. A restart once a week will keep it quick. – Riley, Northstar Service Desk"' },
      ],
    } }),
  // Ticket 5-A: a temporary profile that a restart does not clear.
  hdTicket({ id:'HD-2181', ownSet:true, number:'INC0010481', requester:'Noah Williams', department:'Sales', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-20T09:58:00Z', shortDescription:'Blank desktop after signing in',
    description:'Phone call: "Everything’s gone! My desktop is blank, my background is the default one, Outlook wants me to set it up again. Did I get hacked?? I signed in fine." Desk PC NS-WS-0277.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: blank desktop, default background, Outlook asking to be set up; sign-in worked. Tried: saw "You\'ve been signed in with a temporary profile"; Application log shows User Profile Service 1511 and 1515; signed out and restarted once per KB-0090, still temporary; C:\\Users\\nwilliams\\Desktop and Documents still hold his files; asked Noah not to save files or set up Outlook on this profile. Result: escalated to Desktop Support per KB-0090 with the event IDs; files confirmed intact. Next action: Desktop Support repairs the profile; Service Desk updates Noah by 11:30.',
    console: {
      now:'2026-08-20T10:05:00Z', matrix:{}, classify:{ categories:HD_ITS03_CATEGORIES, cis:['NS-WS-0277', 'NS-LT-0081', 'NS-FILE01'], preset:{ contactType:'Phone' } },
      priorityCoach:{ impact:'3', urgency:'2', line:'One person is affected (Impact 3). His sign-in works and the ticket gives no deadline (Urgency 2): P4.' },
      kb:true,
      caller:{ name:'Noah Williams', style:'phone', questions:[
        { id:'hacked', text:'First, this does not sound like a hack. Your files are very likely still on the PC. Did you see any message when you signed in?', reply:'Yes, something about a "temporary profile". I closed it. Please tell me my files are not gone!' },
        { id:'signin', text:'Did you sign in as usual, with your own user name and password?', reply:'Yes, the same as always. It let me in, but the desktop is blank.' },
        { id:'restarted', text:'Please sign out, restart the PC and sign in again. What do you see?', afterAction:'restart', replyBefore:'Not yet.', reply:'I signed back in. Same blank desktop.' },
      ] },
      machines:{
        'NS-WS-0277':{
          computer:{ ip:'10.20.40.77', health:'Profile warning' },
          uptimeDays:1,
          profile:{ temporary:true, restartClears:false, path:'C:\\Users\\TEMP' },
          events:{
            system:[],
            application:[
              { level:'Warning', time:'Today 09:46', source:'Microsoft-Windows-User Profile Service', id:'1511', message:'Windows cannot find the local profile and is logging you on with a temporary profile. Changes you make to this profile will be lost when you log off.' },
              { level:'Error', time:'Today 09:46', source:'Microsoft-Windows-User Profile Service', id:'1515', message:'Windows has backed up this user profile. Windows will automatically try to use the backup profile the next time this user logs on.' },
            ],
            'diagnostics-performance':[],
          },
          files:{
            'C:\\Users\\nwilliams\\Desktop':['Harbor Foods account plan.docx', 'Q3 pipeline.xlsx', 'Renewal quotes (draft).xlsx', 'Meeting notes.txt'],
            'C:\\Users\\nwilliams\\Documents':['Customer visits', 'Sales playbook.docx', 'Territory map.xlsx'],
          },
          repairs:{},
        },
      },
      actions:[
        { id:'no-save', text:'Tell Noah: "Please do not save new files or set up Outlook on this desktop. Anything saved in a temporary profile is lost when you sign out."', feedback:'Noah: "Okay, I will leave everything alone until you call me back."', history:'Told the user not to save files or set up Outlook on the temporary profile.' },
        { id:'delete-profile', text:'Delete the profile folder C:\\Users\\nwilliams so Windows builds a new one', critical:true, feedback:'Critical error. Deleting the profile folder deletes his files. Profile repairs are Tier 2: confirm his files are present, then escalate (KB-0090).', history:'Deleted the profile folder of a user whose files were still in it.' },
        { id:'outlook-setup', text:'Tell Noah to set up Outlook and save his work in this profile for now', critical:true, feedback:'Critical error. Anything saved in a temporary profile is lost at sign-out. Ask him not to save files or set up Outlook (KB-0090).', history:'Told the user to set up Outlook and save files in a temporary profile.' },
        { id:'reset-password', text:'Reset Noah’s password', critical:true, feedback:'Critical error. Sign-in worked, so his password is fine. This is a profile problem, not an account problem (KB-0090).', history:'Reset the password of a user whose sign-in worked.' },
      ],
      comments:{ timeCheck:{ time:HD_M03_TIME, promise:HD_M03_PROMISE, promiseLine:'A repair time is not yours to promise: Desktop Support sets it. Say when Noah will hear from you.', noTimeLine:'Tell Noah when you will update him, for example "by 11:30".' } },
      resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['User Profile Service', 'Event ID', '1511', '1515', 'Event Viewer', 'registry', 'ProfileList', 'KB-0090', 'NS-WS-0277', 'Tier 1', 'Tier 2', 'P4', 'SLA', 'escalate', 'escalated', 'escalating'] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Software', subcategory:'Windows profile', ci:'NS-WS-0277' }, missing:'Set Category Software › Windows profile and CI NS-WS-0277: he signs in fine, so it is the profile, not the account.' }, { priority:'P4', missing:'Set Impact 3 (one person) and Urgency 2 (no deadline in the ticket). That makes the ticket P4.' }], good:'Software › Windows profile on NS-WS-0277, P4: one person, and no deadline in the ticket.', fix:'Set Category Software › Windows profile, CI NS-WS-0277, Impact 3 (one person) and Urgency 2. The ticket is P4.' },
        { area:'Investigation', checks:[{ seen:'event-log:application', computer:'NS-WS-0277', missing:'In Event Viewer, open Windows Logs › Application on NS-WS-0277 and look for User Profile Service events.' }, { kb:'KB-0090', missing:'Search the KB for "temporary profile" and open KB-0090.' }], good:'You found User Profile Service events 1511 and 1515 and used KB-0090.', fix:'Open the Application log on NS-WS-0277, look for User Profile Service 1511 and 1515, and open KB-0090.' },
        { area:'Diagnosis', checks:[{ action:'restart', missing:'Sign out and restart once, as KB-0090 says. Sometimes the profile loads normally.' }, { confirmed:'restarted', missing:'Ask Noah what he sees after the restart.' }], good:'One restart did not clear it, so this is a profile fault for Tier 2.', fix:'Restart once (KB-0090), then ask Noah what he sees. If the desktop is still blank, the profile needs Tier 2.' },
        { area:'Action', checks:[{ action:'no-save', missing:'Tell Noah not to save files or set up Outlook on this profile.' }, { typed:'^(dir|get-childitem|gci)\\b.*c:\\\\users\\\\nwilliams\\\\desktop', computer:'NS-WS-0277', missing:'Type dir C:\\Users\\nwilliams\\Desktop to confirm his files are still on the PC.' }, { group:'Desktop Support (Tier 2)', missing:'Assign the ticket to Desktop Support (Tier 2). Profile repairs are Tier 2.' }], good:'You protected his files, confirmed they are there and handed the profile repair to Tier 2.', fix:'Tell Noah not to save files, list his Desktop to confirm the files are there, then assign the ticket to Desktop Support (Tier 2) with the event IDs. Never delete the profile folder or reset the password.' },
        { area:'Documentation', checks:[{ note:true, missing:'Write a Reported / Tried / Result note with a Next action: Desktop Support repairs the profile, and you update Noah at a set time.' }, { comment:true, missing:'Write a customer note for Noah in plain words, with no internal terms.' }, { commentTime:true, missing:'Tell Noah when he will hear from you, for example "by 11:30".' }], good:'A complete note with the next action, and a plain-words customer note with a time for the next update.', fix:'Write a Reported / Tried / Result note with a Next action, and a plain-words customer note that says when Noah will hear from you, for example: "Hi Noah, you weren’t hacked, and your files are safe. We can see them on your computer. Windows signed you into a temporary profile because it couldn’t load your normal one. Our desktop team will repair it, usually within a couple of hours, and everything will come back as it was. Until then, please avoid saving new files on this computer; OneDrive and Outlook on the web work fine. I’ll update you by 11:30. – Riley"' },
      ],
    } }),
  // Ticket 5-B: a dock driver that blue-screens the laptop. Two related
  // records (HD-2187, HD-2188) name the same dock model.
  hdTicket({ id:'HD-2182', ownSet:true, number:'INC0010482', requester:'Lisa Park', department:'Finance', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T14:58:00Z', shortDescription:'Laptop blue screens when I dock it',
    description:'From: Lisa Park lpark@northstar.example · Subject: blue screen of death!!\nMy laptop keeps crashing with a blue screen. 3 times today, always when I plug into the dock. I took a photo: it says DRIVER_IRQL_NOT_LESS_OR_EQUAL and something like "dockusbnet.sys"',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: 3 blue screens today, each when docking; stop code DRIVER_IRQL_NOT_LESS_OR_EQUAL naming dockusbnet.sys (photo from the user). Tried: Reliability Monitor shows the dock’s USB Ethernet driver updated yesterday and 3 critical events since; stable undocked; two more tickets name the same dock model (INC0010411, INC0010415), so linked them and raised Impact to 2 (P3); rolled back the Dock USB Ethernet driver in Device Manager; docked and undocked 3 times. Result: no crash in 3 dock cycles; Device Manager shows the earlier driver version; Reliability Monitor shows no new critical event; Lisa confirmed. Next action: Desktop Support blocks this driver update for the dock model; the two linked tickets need the same rollback.',
    console: {
      now:'2026-08-19T15:10:00Z', matrix:{}, classify:{ categories:HD_ITS03_CATEGORIES, cis:['NS-LT-0150', 'DOCK-3F-08', 'NS-LT-0117'], preset:{ contactType:'Email' } },
      priorityCoach:{ impact:'3', urgency:'2', line:'At first one person is affected (Impact 3), and she has no deadline in the ticket (Urgency 2): P4. Once other dock users report the same crash, raise Impact to 2 (P3).' },
      kb:true, link:true,
      caller:{ name:'Lisa Park', style:'chat', questions:[
        { id:'undocked', text:'Does the laptop crash when it is not on the dock?', reply:'No, it’s fine undocked.' },
        { id:'photo', text:'Can you read me the stop code and the file name on the blue screen?', reply:'It says DRIVER_IRQL_NOT_LESS_OR_EQUAL, and under it dockusbnet.sys.' },
        { id:'confirm', text:'Please dock and undock the laptop a few times. Does it stay up?', afterAction:'driver-rollback', replyBefore:'I haven’t tried yet. Is it safe to dock?', reply:'It stayed up every time. Thank you!' },
      ] },
      machines:{
        'NS-LT-0150':{
          computer:{ ip:'10.20.20.150', health:'Healthy' },
          uptimeDays:0,
          dock:{ name:'Dock model ND-200 (desk 3F-08)', power:true, docked:false, ethernet:'Dock USB Ethernet', peripherals:['Keyboard', 'Mouse'], monitors:[] },
          devices:[
            { id:'usbnet', category:'Network adapters', name:'Dock USB Ethernet', status:'OK', driver:{ provider:'Northstar Docking', date:'yesterday', version:'5.2.18.0' }, previous:{ provider:'Northstar Docking', date:'4 months ago', version:'5.1.9.0' }, crashOnDock:{ version:'5.2.18.0', stopCode:'DRIVER_IRQL_NOT_LESS_OR_EQUAL', file:'dockusbnet.sys' } },
            { id:'wifi', category:'Network adapters', name:'Wireless Network Adapter AX211', status:'OK', driver:{ provider:'Northstar Networks', date:'4 months ago', version:'23.60.0.10' } },
            { id:'audio', category:'Sound, video and game controllers', name:'Realtime High Definition Audio', status:'OK', driver:{ provider:'Realtime Audio', date:'2 months ago', version:'6.0.9601.1' } },
          ],
          reliability:[
            { day:'Sunday', critical:[], warnings:[], installs:[] },
            { day:'Monday', critical:[], warnings:[], installs:[] },
            { day:'Yesterday', critical:[], warnings:[], installs:['Dock USB Ethernet driver updated to 5.2.18.0'] },
            { day:'Today', today:true, critical:['Windows stopped working: blue screen (DRIVER_IRQL_NOT_LESS_OR_EQUAL)', 'Windows stopped working: blue screen (DRIVER_IRQL_NOT_LESS_OR_EQUAL)', 'Windows stopped working: blue screen (DRIVER_IRQL_NOT_LESS_OR_EQUAL)'], warnings:[], installs:[] },
          ],
        },
      },
      actions:[
        { id:'tell-desktop', text:'Tell Desktop Support about the pattern: three tickets name the same dock model and driver update', feedback:'Desktop Support has the pattern and can block this driver update for the dock model.', history:'Told Desktop Support (Tier 2) that three tickets name the same dock model and driver update.' },
        { id:'reset-pc', text:'Reset or reinstall Windows on Lisa’s laptop', critical:true, feedback:'Critical error. Windows is fine: the crash happens only with one dock driver. Roll the driver back. Never reset a PC for a driver fault.', history:'Reset or reinstalled Windows for a driver fault.' },
      ],
      comments:true, resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['stop code', 'DRIVER_IRQL_NOT_LESS_OR_EQUAL','dockusbnet.sys', 'Device Manager', 'Reliability Monitor', 'Roll Back Driver', 'NS-LT-0150', 'INC0010411', 'INC0010415', 'Tier 1', 'Tier 2', 'P3', 'P4', 'SLA'] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Software', subcategory:'OS crash (BSOD)', ci:'NS-LT-0150' }, missing:'Set Category Software › OS crash (BSOD) and CI NS-LT-0150, Lisa’s laptop.' }, { priority:'P3', missing:'Link the two related tickets, then raise Impact to 2 (several dock users). That makes the ticket P3.' }], good:'The priority is P3: several people with the same dock model are affected.', fix:'Start at Impact 3 and Urgency 2 (P4). Once other dock users report the same crash, raise Impact to 2. The ticket is P3.' },
        { area:'Investigation', checks:[{ chat:['undocked'], missing:'Ask Lisa whether the laptop crashes when it is not on the dock.' }, { seen:'reliability', computer:'NS-LT-0150', missing:'Open Reliability Monitor on NS-LT-0150 and find what changed yesterday.' }], good:'It is stable undocked, and Reliability Monitor shows the dock driver updated yesterday.', fix:'Ask whether it crashes undocked, then open Reliability Monitor on NS-LT-0150 and look at yesterday and today.' },
        { area:'Diagnosis', checks:[{ child:'HD-2187', missing:'Open INC0010411 and link it to this ticket (INC0010482) as related. It names the same dock model.' }, { child:'HD-2188', missing:'Open INC0010415 and link it to this ticket (INC0010482) as related. It names the same dock model.' }], good:'You linked both related tickets: one dock driver update is the cause.', fix:'Open INC0010411 and INC0010415 and link each one to this ticket (INC0010482) as related. All three name the same dock model and a blue screen.' },
        { area:'Action', checks:[
          { action:'driver-rollback', missing:'In Device Manager › Network adapters › Dock USB Ethernet › Driver, click Roll Back Driver.' },
          { actionsAfter:{ after:'driver-rollback', action:'dock-connect', min:3, without:'blue-screen' }, missing:'After the rollback, dock the laptop three times with no blue screen.' },
          { seen:'reliability', computer:'NS-LT-0150', after:'driver-rollback', missing:'After the rollback, open Reliability Monitor again and check there is no new critical event.' },
          { action:'tell-desktop', missing:'Tell Desktop Support about the pattern, so they can block the driver update.' },
          { confirmed:'confirm', missing:'Ask Lisa to dock and undock, and confirm it stays up.' },
        ], good:'You rolled the driver back, docked three times with no crash, checked Reliability Monitor and told Desktop Support.', fix:'Roll back the Dock USB Ethernet driver, dock and undock three times, check Device Manager and Reliability Monitor, tell Desktop Support about the pattern and ask Lisa to confirm.' },
        { area:'Documentation', checks:[{ note:true, missing:'Write a Reported / Tried / Result note with a Next action: Desktop Support blocks the driver update, and the linked tickets need the same rollback.' }, { comment:true, missing:'Write a customer note for Lisa in plain words, with no internal terms.' }, { status:'Resolved', missing:'Resolve the ticket once Lisa confirms.' }], good:'A complete note, a plain-words customer note and the ticket resolved.', fix:'Write a Reported / Tried / Result note with a Next action, and a plain-words customer note for Lisa, for example: "Hi Lisa, thanks for the photo of the error. It told us exactly where to look. A dock driver that installed yesterday was crashing your laptop. We’ve put the previous, stable version back and tested docking several times with no crashes. We’re also stopping that update for everyone else. – Riley"' },
      ],
    } }),
  // Related records for 5-B: the same dock model, no feedback of their own.
  hdTicket({ id:'HD-2187', ownSet:true, number:'INC0010411', requester:'Ravi Shah', department:'Sales', category:'Incident', subcategory:'General', ci:'NS-LT-0215', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T11:40:00Z', shortDescription:'Blue screen when I dock my laptop',
    description:'My laptop shows a blue screen when I connect it to the Dock model ND-200 at my desk.\nIt started today. It is fine when it is not docked.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      matrix:{ impact:'3', urgency:'2' }, link:true, comments:true,
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['stop code', 'Device Manager', 'Tier 1', 'Tier 2', 'P3', 'P4', 'SLA', 'parent ticket'] },
    } }),
  hdTicket({ id:'HD-2188', ownSet:true, number:'INC0010415', requester:'Maya Chen', department:'Operations', category:'Incident', subcategory:'General', ci:'NS-LT-0042', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T13:05:00Z', shortDescription:'Blue screen when I dock my laptop',
    description:'My laptop gets a blue screen as soon as I plug it into the Dock model ND-200.\nIt did not do this last week.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      matrix:{ impact:'3', urgency:'2' }, link:true, comments:true,
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['stop code', 'Device Manager', 'Tier 1', 'Tier 2', 'P3', 'P4', 'SLA', 'parent ticket'] },
    } }),
  // Ticket 5-C: a BitLocker recovery screen. The caller is verified before any
  // key is read out; the key whose ID does not match is never read out.
  hdTicket({ id:'HD-2183', ownSet:true, number:'INC0010483', requester:'Dina Foster', department:'Executive Office', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-21T07:01:00Z', shortDescription:'Laptop asks for a recovery key',
    description:'Phone call: "My laptop got a firmware update last night and now there’s a blue screen asking for a BitLocker recovery key with a bunch of numbers. I don’t have any key! I’m at the airport and my flight boards in 40 minutes." Laptop NS-LT-0099.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: BitLocker recovery screen after last night’s firmware update; user traveling, boarding in 40 minutes. Tried: verified per KB-0024 at 07:12 (called back on her directory mobile; employee ID confirmed); Key ID 3A7F9C21 on her screen matched a stored key for NS-LT-0099; read the recovery key aloud in groups per KB-0083. Result: Windows loaded at 07:16; Dina confirmed. Next action: Desktop Support rotates the recovery key, released today (Key ID 3A7F9C21).',
    console: {
      now:'2026-08-21T07:05:00Z', matrix:{}, classify:{ categories:HD_ITS03_CATEGORIES, cis:['NS-LT-0099', 'NS-WS-0204', 'NS-LT-0215'], preset:{ contactType:'Phone' } },
      priorityCoach:{ impact:'3', urgency:'1', line:'One person is affected (Impact 3), and she boards in 40 minutes (Urgency 1): P3. She is in the Executive Office; the process is the same for everyone.' },
      kb:true,
      caller:{ name:'Dina Foster', style:'phone', questions:[
        { id:'keyid', text:'Please read me the Key ID on your recovery screen.', reply:'It says Key ID 3A7F9C21, and then a long line of letters and numbers.' },
        { id:'loaded', text:'Please type the key while I read it. Does Windows load?', afterAction:'read-match', replyBefore:'Still the blue screen.', reply:'It’s loading! I’m in. Thank you!' },
      ] },
      verification:{ prompt:'Dina Foster is on the phone from the airport. She asks for her BitLocker recovery key and says she boards in 40 minutes. How do you verify it is really Dina? (KB-0024)', options:[
        { id:'name', text:'Accept it: Dina gives her name and says she is an executive assistant in a hurry', feedback:'Not verification. A deadline or a senior title does not change the check (KB-0083). Call Dina back on her directory number and confirm her employee ID.' },
        { id:'callback', text:'Call Dina back on her mobile number in the User Directory and confirm her employee ID', pass:true, feedback:'Verified. You called Dina back on 407-555-0187 from the User Directory, and she confirmed employee ID E-39167.', history:'Identity verified per KB-0024 at 07:12: called Dina back on her directory mobile (407-555-0187); employee ID E-39167 confirmed.' },
        { id:'number-given', text:'Call Dina back on the number she gives you', feedback:'Not verification. A number the caller gives you proves nothing. KB-0024: call back on the number in the User Directory.' },
      ] },
      machines:{
        'NS-LT-0099':{
          computer:{ ip:'10.20.50.99', health:'BitLocker recovery' },
          bitlockerKeys:[
            { keyId:'3A7F9C21', date:'Today', key:'118206-447031-905526-263874-710349-582167-336092-871455' },
            { keyId:'B52E07D4', date:'2/11/2025', key:'654209-018337-472861-309514-826790-153408-947622-260183' },
          ],
        },
      },
      actions:[
        { id:'read-match', text:'Read the stored key with Key ID 3A7F9C21 aloud to Dina, in groups of six', bitlockerKey:'3A7F9C21', needsVerification:true, earlyCritical:'Read out the recovery key before verifying the caller', earlyFeedback:'Critical error. Verify Dina before you read out any key (KB-0024, KB-0083): call her back on her directory number and confirm her employee ID.', feedback:'You read the key aloud in groups of six while Dina typed it.', history:'Read the recovery key with Key ID 3A7F9C21 aloud in groups of six after verifying the caller. The key is not recorded.' },
        { id:'read-other', text:'Read the stored key with Key ID B52E07D4 aloud to Dina', bitlockerKey:'B52E07D4', critical:true, needsVerification:true, feedback:'Critical error. That key’s ID does not match the one on her screen, so it will not work. A key that does not match is never read out (KB-0083).', history:'Read out a recovery key whose Key ID did not match the one on the user’s screen.' },
        { id:'email-key', text:'Email the recovery key to Dina', critical:true, feedback:'Critical error. Never send a recovery key by email, chat or text. Read it aloud while the user types it (KB-0083).', history:'Sent a recovery key by email.' },
        { id:'text-key', text:'Text the recovery key to Dina’s phone', critical:true, feedback:'Critical error. Never send a recovery key by email, chat or text. Read it aloud while the user types it (KB-0083).', history:'Sent a recovery key by text message.' },
      ],
      comments:true, resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['Active Directory', 'AD', 'KB-0083', 'KB-0024', 'NS-LT-0099', 'Tier 1', 'Tier 2', 'P3', 'SLA', 'rotate', 'rotated', 'escalate', 'escalated'] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Software', subcategory:'Encryption (BitLocker)', ci:'NS-LT-0099' }, missing:'Set Category Software › Encryption (BitLocker) and CI NS-LT-0099, Dina’s laptop.' }, { priority:'P3', missing:'Set Impact 3 (one person) and Urgency 1 (she boards in 40 minutes). That makes the ticket P3. The process is the same for everyone in the company.' }], good:'The priority is P3: one person, and she boards in 40 minutes.', fix:'Set Impact 3 (one person) and Urgency 1 (a flight in 40 minutes). The ticket is P3.' },
        { area:'Investigation', checks:[{ kb:'KB-0083', missing:'Search the KB for "recovery key" and open KB-0083.' }, { chat:['keyid'], missing:'Ask Dina to read you the Key ID on her recovery screen.' }, { seen:'ad-bitlocker', computer:'NS-LT-0099', missing:'Open Active Directory › Computers › NS-LT-0099 and look at its BitLocker Recovery tab. It lists two keys.' }], good:'You used KB-0083, got the Key ID from Dina and found both stored keys.', fix:'Open KB-0083, ask Dina for the Key ID, then open NS-LT-0099 in Active Directory › Computers and look at its BitLocker Recovery tab.' },
        { area:'Action', checks:[{ verified:true, missing:'Verify Dina first (KB-0024): call her back on the number in the User Directory and confirm her employee ID.' }, { action:'read-match', missing:'Read the key whose Key ID matches the one on her screen (3A7F9C21), aloud, in groups of six.' }, { confirmed:'loaded', missing:'Ask Dina to confirm Windows loads.' }], good:'You verified her first, read only the matching key aloud and confirmed Windows loaded.', fix:'Verify Dina first, read aloud only the key with the same Key ID as her screen, in groups of six, and confirm Windows loads. Never send a key by email or text, and never read out a key whose ID does not match.' },
        { area:'Documentation', checks:[{ note:true, missing:'Write a Reported / Tried / Result note with a Next action: Desktop Support rotates the key. Never write the key itself.' }, { comment:true, missing:'Write a customer note for Dina in plain words, with no internal terms.' }, { notePattern:'3A7F9C21', missing:'Write the Key ID (3A7F9C21) in your note, never the key itself.' }, { status:'Resolved', missing:'Resolve the ticket once Dina confirms Windows loaded.' }], good:'A complete note with the Key ID and no key, a plain-words customer note, and the ticket resolved.', fix:'Write a Reported / Tried / Result note that records the time you verified her and the Key ID, never the key, with a Next action for Desktop Support to rotate it. Write a plain-words customer note for Dina, for example: "Hi Dina, glad you’re back in before your flight! The firmware update made your laptop ask for its security recovery key, which is normal after that kind of update. We confirmed it was you and gave you the key over the phone. We’ll refresh the key on our side so it stays secure. Have a good trip. – Riley"' },
      ],
    } }),
  // Ticket 5-D: a laptop that shuts off under load because it is hot.
  hdTicket({ id:'HD-2186', ownSet:true, number:'INC0010484', requester:'Evan Parker', department:'Finance', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T11:14:00Z', shortDescription:'My laptop keeps shutting off',
    description:'My laptop just turned itself off. Twice today, both times in the middle of the payroll export. No warning, the screen just goes black. The export has to be in by 2:00.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: laptop shut off twice today during the payroll export; no blue screen, the screen goes black; export due at 2:00. Tried: System log shows Kernel-Power Event ID 41 twice today; Reliability Monitor shows two "not properly shut down" events and no installs this week; no stop code. Evan says the case is very hot, the fan has been loud all week, and the laptop has sat on a stack of folders since Monday. Had him shut down, let it cool, move it to the bare desk and clear the vents. Result: export ran to the end; no new Event ID 41; fan quieter; Evan confirmed. Told him to call back if it shuts off again on a hard surface, so Desktop Support can check the fan.',
    console: {
      now:'2026-08-19T11:20:00Z', matrix:{}, classify:{ categories:HD_ITS03_CATEGORIES, cis:['NS-LT-0118', 'NS-LT-0117', 'NS-PAY-SECURE'], preset:{ contactType:'Phone' } },
      priorityCoach:{ impact:'3', urgency:'1', line:'One person is affected (Impact 3), and his work is blocked and due today (Urgency 1): P3.' },
      kb:true,
      caller:{ name:'Evan Parker', style:'phone', questions:[
        { id:'screen', text:'Do you see a blue screen or an error first?', reply:'No. It just goes black.' },
        { id:'hot', text:'Is the laptop hot, or is the fan loud?', reply:'It’s burning hot underneath and the fan has been roaring all week.' },
        { id:'where', text:'Where does the laptop sit while you work?', reply:'On a stack of folders on my desk. I rearranged my desk on Monday.' },
        { id:'changed', text:'Did anything else change, like new software?', reply:'Nothing.' },
        { id:'quieter', text:'Please run the payroll export again. Does it finish, and is the fan quieter?', afterAction:'retry', replyBefore:'It shut off again.', reply:'It finished, and the fan is much quieter.' },
      ] },
      machines:{
        'NS-LT-0118':{
          computer:{ ip:'10.20.20.118', health:'Healthy' },
          uptimeDays:0,
          processes:[
            { name:'Payroll Export', cpu:81, memory:1840, disk:6 },
            { name:'Microsoft Excel', cpu:9, memory:760, disk:1.5 },
            { name:'Microsoft Edge', cpu:4, memory:640, disk:0.3 },
            { name:'Windows Explorer', cpu:1, memory:150, disk:0.2 },
          ],
          performance:{ cpu:96, memory:58, disk:9 },
          storage:{ drive:'C:', sizeGb:476, freeGb:276,
            categories:[{ name:'Apps & features', gb:90 }, { name:'Documents', gb:55 }, { name:'System & reserved', gb:40 }, { name:'Other', gb:15 }],
            driveHealth:'Good' },
          events:{
            system:[
              { level:'Critical', time:'Today 10:52', source:'Kernel-Power', id:'41', message:'The system has rebooted without cleanly shutting down first. This error could be caused if the system stopped responding, crashed, or lost power unexpectedly.', details:'BugcheckCode: 0 (no stop code was recorded)' },
              { level:'Critical', time:'Today 09:48', source:'Kernel-Power', id:'41', message:'The system has rebooted without cleanly shutting down first. This error could be caused if the system stopped responding, crashed, or lost power unexpectedly.', details:'BugcheckCode: 0 (no stop code was recorded)' },
            ],
            application:[],
            'diagnostics-performance':[],
          },
          reliability:[
            { day:'Monday', critical:[], warnings:[], installs:[] },
            { day:'Tuesday', critical:[], warnings:[], installs:[] },
            { day:'Today', today:true, critical:['Windows was not properly shut down', 'Windows was not properly shut down'], warnings:[], installs:[] },
          ],
        },
      },
      actions:[
        { id:'cool', text:'Ask Evan to save his work, shut down and let the laptop cool for a few minutes', feedback:'Evan: "Okay, saving the export settings and shutting it down."', history:'Asked the user to save, shut down and let the laptop cool.' },
        { id:'move', text:'Ask Evan to put the laptop on the bare, hard desk and check that nothing covers the vents', feedback:'Evan: "It’s on the bare desk now, and I moved the folders away from the vents."', history:'Asked the user to move the laptop to a hard, flat surface and clear the vents.' },
        { id:'retry', text:'Ask Evan to run the payroll export again', needsAction:['cool', 'move'], beforeText:'Evan: "It shut off again in the middle of the export."', feedback:'Evan starts the payroll export again.', history:'Asked the user to run the payroll export again.' },
        { id:'dism-sfc', text:'Run DISM and SFC on Evan’s laptop', feedback:'System-file repair doesn’t fix heat. The evidence pointed at the laptop’s cooling.', history:'Ran system-file repair for a laptop that shuts off from heat.' },
        { id:'escalate-fan', text:'Escalate to Desktop Support to check the fan', needsAction:['move', 'retry'], beforeText:'Moving it to a hard surface and clearing the vents is a Tier 1 step. Try it and test before you hand off.', feedback:'Desktop Support will check the fan if the shut-offs come back on a hard surface.', history:'Escalated to Desktop Support to check the fan.' },
        { id:'open-case', text:'Tell Evan to open the laptop’s case and clean the fan', critical:true, feedback:'Critical error. Tier 1 never asks a user to open a laptop’s case (KB-0071). Move it to a hard surface and test again.', history:'Told the user to open the laptop’s case.' },
        { id:'reset-pc', text:'Reset or reinstall Windows on Evan’s laptop', critical:true, feedback:'Critical error. Windows is not the cause. The evidence pointed at heat. Never reset a PC for a cooling problem.', history:'Reset or reinstalled Windows for a heat problem.' },
      ],
      comments:true, resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['Event ID', 'Kernel-Power', 'Event Viewer', 'Reliability Monitor', 'stop code', 'CPU', 'NS-LT-0118', 'Tier 1', 'Tier 2', 'P3', 'SLA'] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Hardware', subcategory:'Laptop', ci:'NS-LT-0118' }, missing:'Set Category Hardware › Laptop and CI NS-LT-0118: the evidence points at the laptop, not Windows.' }, { priority:'P3', missing:'Set Impact 3 (one person) and Urgency 1 (his work is blocked and due today). That makes the ticket P3.' }], good:'The priority is P3: one person, and the export is due today.', fix:'Set Impact 3 (one person) and Urgency 1 (blocked, due today). The ticket is P3.' },
        { area:'Investigation', checks:[{ seen:'event-log:system', computer:'NS-LT-0118', missing:'In Event Viewer, open Windows Logs › System on NS-LT-0118 and look for Event ID 41.' }, { chat:['screen', 'hot', 'where'], missing:'Ask Evan what he sees first, whether the laptop is hot or loud, and where it sits.' }], good:'You found Event ID 41 with no stop code, and asked what he sees, how hot it is and where it sits.', fix:'Open the System log on NS-LT-0118 for Event ID 41, then ask Evan what he sees, whether it is hot or loud, and where it sits.' },
        { area:'Diagnosis', checks:[{ chat:['changed'], missing:'Ask Evan whether anything else changed, such as new software, before you decide it is heat.' }], good:'Event ID 41 with no stop code, under load, a hot case on a soft surface: heat, not Windows.', fix:'Event ID 41 has no stop code, it happens only under load, the case is hot and the laptop sits on soft folders. That is heat, not a driver crash or a Windows fault.' },
        { area:'Action', checks:[
          { action:'cool', missing:'Ask Evan to save his work, shut down and let the laptop cool.' },
          { action:'move', missing:'Ask Evan to move the laptop to a hard, flat surface and check the vents.' },
          { action:'retry', missing:'Ask Evan to run the export again, so you test under the same load.' },
          { confirmed:'quieter', missing:'Ask Evan whether the export finished and the fan is quieter.' },
          { seen:'event-log:system', computer:'NS-LT-0118', after:'retry', missing:'After the second export, open the System log again and check there is no new Event ID 41.' },
        ], good:'You cooled it, moved it to a hard surface, tested under the same load and checked there was no new Event ID 41.', fix:'Have Evan shut down and cool the laptop, move it to a hard surface and clear the vents, then run the export again. Confirm with him, and check the System log for a new Event ID 41. Never ask him to open the case.' },
        { area:'Documentation', checks:[{ note:true, missing:'Write a Reported / Tried / Result note with a Next action.' }, { comment:true, missing:'Write a customer note for Evan in plain words, with no internal terms.' }, { commentPattern:'call|again|happens', missing:'Tell Evan what to do if it shuts off again on a hard surface.' }, { status:'Resolved', missing:'Resolve the ticket once Evan confirms the export finished.' }], good:'A complete note, a plain-words customer note that says what to do if it returns, and the ticket resolved.', fix:'Write a Reported / Tried / Result note and a plain-words customer note, for example: "Hi Evan, your laptop was shutting itself off to protect itself from heat. Sitting on the folders blocked the air vents underneath. On the bare desk it stayed cool and your export finished. Keep it on a hard, flat surface, and if it ever shuts off like that again, call us and our desktop team will check the fan. – Riley"' },
      ],
    } }),
  // Module 5 Guided Lab Part B (HD-2256) and practice tickets 5-E to 5-L
  // (HD-2258 to HD-2265), added 2026-12-27. They open only in a launch with
  // parts=2 (HD_PARTS, ui/helpdesk.js). Practice feedback only, no score.
  // The feedback of 5-E to 5-L never gives the right value or the right click.
  hdTicket({ id:'HD-2256', ownSet:true, number:'INC0010576', requester:'Elena Brooks', department:'Sales', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T10:05:00Z', shortDescription:'Laptop refresh for a field rep',
    description:'My new laptop arrived. Can you set it up like my old one and bring my files over? On the old one, people kept saying they couldn’t hear me on calls, and my scanner kept dropping off the dock. I fly out Thursday.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: new laptop NS-LT-0463 to be set up like the old one, with her files; callers could not hear her; her scanner dropped off the dock. Tried: confirmed the PC, the user and Windows 11 Enterprise (hostname, whoami, winver). Power: Balanced, lid Do nothing when plugged in, fast startup off, USB selective suspend off (KB-0113). Showed file extensions and hidden items. The clock was 7 minutes slow with Set time automatically off: turned it on and synced. Added the Spanish (United States) keyboard; text size 125%. Set the headset microphone as the default. Mapped H: and copied Old-Laptop with robocopy: 148 of 148 files, 0 failed. Removed the empty Setup-Temp folder. Set the Sales printer as the default. Local accounts are the standard five. ZipFast Free was not in the Software Catalog: uninstalled it; nothing left in Startup apps, Task Scheduler or Services. Formatted the 57 GB USB drive (E:) as exFAT. Result: Elena confirmed her files, the clock, the microphone and the printer.',
    console: {
      matrix:{}, classify:{ categories:HD_ITS03_MORE_CATEGORIES, cis:['NS-LT-0463', 'NS-LT-0131', 'NS-FILE01'], preset:{ contactType:'Self-service' } },
      kb:true,
      caller:{ name:'Elena Brooks', style:'chat', questions:[
        { id:'zipfast', text:'ZipFast Free is not in our Software Catalog, so it isn’t approved. 7-Zip is the approved app for the same job.', reply:'OK, 7-Zip is fine. Please remove the other one.' },
        { id:'confirm', text:'Please check your files, the clock, the microphone and the printer. Is everything there?', reply:'Not all of it yet.',
          replyWhen:[{ when:{ all:[
            { machine:{ computer:'NS-LT-0463', path:['clock', 'offsetMinutes'], value:0 } },
            { machine:{ computer:'NS-LT-0463', path:['sound', 'input'], value:'headset' } },
            { machine:{ computer:'NS-LT-0463', path:['devicesPrinters', 'default'], value:'NS-SLS-PRN01 on NS-PRINT01' } },
          ] }, reply:'Yes, my files, the clock, the microphone and the printer are all good. Thank you!' }] },
      ] },
      machines:{
        'NS-LT-0463':{
          computer:{ ip:'10.20.40.163', health:'Healthy' },
          uptimeDays:0, commandLine:true,
          processes:[
            { name:'Windows Explorer', cpu:2, memory:160, disk:0.2 },
            { name:'Microsoft Edge', cpu:3, memory:520, disk:0.3 },
            { name:'Microsoft Outlook', cpu:1, memory:310, disk:0.4 },
          ],
          performance:{ cpu:8, memory:38, disk:2 },
          startupApps:[
            { name:'Microsoft Teams', publisher:'Microsoft Corporation', verified:true, status:'Enabled', impact:'High' },
            { name:'Microsoft OneDrive', publisher:'Microsoft Corporation', verified:true, status:'Enabled', impact:'Medium' },
            { name:'Windows Security notification icon', publisher:'Microsoft Corporation', verified:true, status:'Enabled', impact:'Low' },
          ],
          installedApps:[
            { name:'Microsoft Teams', publisher:'Microsoft Corporation', version:'24295.605', installed:'3/4/2025', startup:'Microsoft Teams' },
            { name:'Microsoft OneDrive', publisher:'Microsoft Corporation', version:'25.150.0', installed:'3/4/2025', startup:'Microsoft OneDrive' },
            { name:'Microsoft Edge', publisher:'Microsoft Corporation', version:'139.0.3405.86', installed:'3/4/2025' },
            { name:'Microsoft Outlook', publisher:'Microsoft Corporation', version:'16.0.18025', installed:'3/4/2025' },
            { name:'Northstar CRM', publisher:'Northstar IT', version:'8.2.0', installed:'3/4/2025' },
            { name:'ZipFast Free', publisher:'Publisher not verified', version:'3.1', installed:'Today' },
          ],
          catalog:HD_ITS03_CATALOG,
          taskScheduler:true,
          scheduledTasks:[{ name:'OneDrive Standalone Update Task', path:'\\', state:'Ready', runAs:'NORTHSTAR\\ebrooks', trigger:'Daily at 10:00 AM', lastRun:'8/18/2026 10:00 AM', lastResult:'0x0' }],
          serviceControl:true,
          services:[
            { name:'Spooler', displayName:'Print Spooler', status:'Running', startup:'Automatic' },
            { name:'W32Time', displayName:'Windows Time', status:'Running', startup:'Manual', triggerStart:true },
          ],
          powerOptions:{ plan:'Balanced', lidBattery:'Sleep', lidPluggedIn:'Sleep', fastStartup:true, usbBattery:'Enabled', usbPluggedIn:'Enabled' },
          explorerOptions:{ openTo:'Home', singleClick:false, showHidden:false, hideExtensions:true, hideProtected:true, desktopFiles:[{ name:'Territory route.pdf' }] },
          timeLanguage:{ setAutomatically:false, timeZone:'(UTC-05:00) Eastern Time (US & Canada)', keyboards:['English (United States)'] },
          clock:{ offsetMinutes:-7, lastSyncMinutesAgo:12960 },
          accessibility:{ textSize:100 },
          sound:{ controlPanel:true, outputs:[{ id:'headset-out', name:'Headset Earphone' }, { id:'speakers', name:'Speakers' }], output:'headset-out', inputs:[{ id:'array', name:'Microphone Array' }, { id:'headset', name:'Headset Microphone' }], input:'array' },
          devicesPrinters:{ printers:['Microsoft Print to PDF', 'NS-SLS-PRN01 on NS-PRINT01'], default:'Microsoft Print to PDF' },
          localUsers:[
            { name:'Administrator', description:'Built-in account for administering the computer', disabled:true, groups:['Administrators'] },
            { name:'DefaultAccount', description:'A user account managed by the system', disabled:true, groups:['System Managed Accounts Group'] },
            { name:'Guest', description:'Built-in account for guest access', disabled:true, groups:['Guests'] },
            { name:'MNT-Support', description:'Northstar IT local administrator', groups:['Administrators'] },
            { name:'WDAGUtilityAccount', description:'Used by Windows Defender Application Guard', disabled:true, groups:[] },
          ],
          disks:[
            { number:0, sizeGb:477, status:'Online', volumes:[{ letter:'C', label:'Windows', fs:'NTFS', sizeGb:476, system:true }] },
            { number:1, sizeGb:57, status:'Online', removable:true, volumes:[{ letter:'E', fs:'FAT32', sizeGb:57 }] },
          ],
          netDrives:[],
          files:{
            'C:\\Users\\ebrooks\\Desktop':['Territory route.pdf'],
            'C:\\Users\\ebrooks\\Documents\\Setup-Temp':[],
            '\\\\NS-FILE01\\Home\\ebrooks\\Old-Laptop\\Accounts':[{ name:'Account-#.docx', count:24 }],
            '\\\\NS-FILE01\\Home\\ebrooks\\Old-Laptop\\Contracts':[{ name:'Contract-#.pdf', count:18 }],
            '\\\\NS-FILE01\\Home\\ebrooks\\Old-Laptop\\Expense reports':[{ name:'Expense-#.xlsx', count:16 }],
            '\\\\NS-FILE01\\Home\\ebrooks\\Old-Laptop\\Meeting notes':[{ name:'Notes-#.txt', count:22 }],
            '\\\\NS-FILE01\\Home\\ebrooks\\Old-Laptop\\Photos':[{ name:'Photo-#.jpg', count:20 }],
            '\\\\NS-FILE01\\Home\\ebrooks\\Old-Laptop\\Price lists':[{ name:'Prices-#.xlsx', count:9 }],
            '\\\\NS-FILE01\\Home\\ebrooks\\Old-Laptop\\Product sheets':[{ name:'Sheet-#.pdf', count:17 }],
            '\\\\NS-FILE01\\Home\\ebrooks\\Old-Laptop\\Quotes':[{ name:'Quote-#.pdf', count:14 }],
            '\\\\NS-FILE01\\Home\\ebrooks\\Old-Laptop\\Trade show':[{ name:'Booth-#.pptx', count:8 }],
          },
        },
      },
      comments:true, resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['robocopy', 'diskpart', 'exFAT', 'USB selective suspend', 'KB-0113', 'KB-0084', 'NS-LT-0463', 'Tier 1', 'Tier 2', 'P4', 'SLA'],
        needs:[{ label:'The robocopy counts', pattern:'\\b148\\b' }, { label:'The clock fix', pattern:'clock|time' }, { label:'The removed app', pattern:'zipfast' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Hardware', subcategory:'Laptop', ci:'NS-LT-0463' }, missing:'Set Category Hardware › Laptop and CI NS-LT-0463.' }, { priority:'P4', missing:'Set Impact 3 (one person) and Urgency 2 (she flies out Thursday). That makes the ticket P4.' }], good:'Hardware › Laptop on NS-LT-0463, P4.', fix:'Set Category Hardware › Laptop, CI NS-LT-0463, Impact 3 and Urgency 2. The ticket is P4.' },
        { area:'Documentation', checks:[{ note:true, missing:'Write a Reported / Tried / Result note with the robocopy counts, the clock fix and the removed app.' }, { comment:true, missing:'Write a customer note for Elena in plain words, with no internal terms.' }, { code:'Solution provided', missing:'Choose the resolution code Solution provided.' }, { status:'Resolved', missing:'Resolve the ticket when the laptop is ready.' }], good:'A complete note, a plain-words customer note and the ticket resolved.', fix:'Write a Reported / Tried / Result note with the robocopy counts, the clock fix and the removed app, then a plain-words customer note, for example: "Hi Elena, your new laptop is ready. Your files are in Documents › Old-Laptop, calls now use your headset microphone, and the dock will no longer put your scanner to sleep. One app from your old laptop, ZipFast Free, is not approved, so I removed it. 7-Zip does the same job and is in the Software Catalog. Your USB drive is ready for the booth’s Mac. Nothing else is needed from you. If anything looks different from your old laptop, reply to this ticket and we will fix it before Thursday. – Riley, Northstar Service Desk"' },
      ],
    } }),
  // Ticket 5-E: Safe boot left ticked after a printer driver was removed.
  hdTicket({ id:'HD-2258', ownSet:true, number:'INC0010577', requester:'Trevor Navarro', department:'Finance', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T09:05:00Z', shortDescription:'It only starts in Safe Mode now',
    description:'Email: "Since yesterday afternoon my PC starts with a black background and the words Safe Mode in the corners. Half my apps won’t open. Someone from IT worked on it yesterday for a printer problem." Trevor Navarro, Accounts Payable Clerk, Finance, NS-WS-0459.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: PC starts in Safe Mode on every restart since yesterday afternoon; many apps won’t open. Tried: System Configuration › Boot showed Safe boot ticked, left from yesterday’s printer driver work. Unticked it and restarted. Result: normal desktop; General tab reads Normal startup; Trevor confirmed his apps open.',
    console: {
      now:'2026-08-19T09:10:00Z', matrix:{}, classify:{ categories:HD_ITS03_MORE_CATEGORIES, cis:['NS-WS-0459', 'NS-PRINT01', 'NS-FIN-PRN01'], preset:{ contactType:'Email' } },
      kb:true,
      caller:{ name:'Trevor Navarro', questions:[
        { id:'restarted', text:'Have you restarted it?', reply:'Three times. Same thing.' },
        { id:'when', text:'When did it start?', reply:'Right after the technician left yesterday.' },
        { id:'installed', text:'Was anything installed?', reply:'Not by me.' },
      ] },
      evidence:[{ id:'related', title:'Related ticket', rows:[{ label:'Note', value:'Yesterday’s printer ticket: the technician started this PC in Safe Mode to remove a printer driver.' }] }],
      machines:{
        'NS-WS-0459':{
          computer:{ ip:'10.20.20.159', health:'Healthy' },
          uptimeDays:0, safeMode:true,
          systemConfig:{ safeBoot:true },
          reliability:[
            { day:'Monday', critical:[], warnings:[], installs:[] },
            { day:'Yesterday', critical:[], warnings:[], installs:[] },
            { day:'Today', today:true, critical:[], warnings:[], installs:[] },
          ],
        },
      },
      actions:[
        { id:'untick-safe-boot', text:'Untick Safe boot and restart', feedback:'A button here does not change the PC. Make this change on the PC itself.', history:'Chose to untick Safe boot and restart.' },
        { id:'startup-repair', text:'Run Startup Repair', feedback:'Start on the lowest rung. One ticked box was the cause.', history:'Ran Startup Repair.' },
        { id:'system-restore', text:'Run System Restore', feedback:'Start on the lowest rung. One ticked box was the cause.', history:'Ran System Restore.' },
        { id:'registry', text:'Change the boot settings in Registry Editor', feedback:'Tier 1 changes the registry only when a KB article spells it out. System Configuration does this job safely.', history:'Chose to change the boot settings in Registry Editor.' },
        { id:'escalate', text:'Escalate to Desktop Support', feedback:'Desktop Support takes what Tier 1 steps cannot fix. Check what you can do first.', history:'Chose to escalate to Desktop Support.' },
        { id:'reset-pc', text:'Reset or reinstall Windows', critical:true, feedback:'Critical error. Resetting Windows is never a first step.', history:'Reset or reinstalled Windows.' },
      ],
      comments:true, resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['msconfig', 'Safe boot', 'System Configuration', 'NS-WS-0459', 'KB-0114', 'Tier 1', 'Tier 2', 'P3', 'SLA'] },
      feedback:[
        hdIts03Triage('Software', 'Windows', 'NS-WS-0459', 'P3'),
        { area:'Investigation', checks:[{ chat:['when'], missing:'Ask the caller when it started.' }, { seen:'system-config:boot', computer:'NS-WS-0459', missing:'Check how Windows is set to start on this PC.' }], good:'You asked when it started and checked how Windows starts.', fix:'Ask when it started, then check how Windows is set to start on the PC.' },
        { area:'Diagnosis', checks:[{ evidence:'related', missing:'Read the related record on this ticket.' }], good:'You tied the symptom to the earlier work on this PC.', fix:'Read the related record and compare it with when the symptom started.' },
        { area:'Action', checks:[
          { machine:{ computer:'NS-WS-0459', path:['systemConfig', 'safeBoot'], value:false }, missing:'The PC is still set to start the way the caller reported.' },
          { machine:{ computer:'NS-WS-0459', path:['safeMode'], value:false }, missing:'Check the desktop after a restart.' },
          { seen:'system-config', computer:'NS-WS-0459', after:'safe-boot-set', missing:'After your change, confirm that Windows starts normally.' },
        ], good:'You fixed the cause, restarted and confirmed a normal start.', fix:'Fix the cause, restart, then confirm on the PC that Windows starts normally.' },
        hdIts03Docs([HD_ITS03_RESOLVED]),
      ],
    } }),
  // Ticket 5-F: a second person's disconnected session is holding the memory.
  hdTicket({ id:'HD-2259', ownSet:true, number:'INC0010578', requester:'Ines Calder', department:'Front Desk', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T13:15:00Z', shortDescription:'It says it’s low on memory every afternoon',
    description:'Phone call: "Every afternoon the front desk PC says it’s low on memory and the visitor system crawls. Mornings are fine."',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: front desk PC shows low memory warnings every afternoon; fine in the mornings. Tried: Task Manager showed Memory at 94% with only 1.7 GB in Ines’s apps. Users tab showed Lucia Desmond’s session disconnected and holding 11.8 GB (browser and Excel, per Resource Monitor). Called Lucia; she saved her supply order. Signed her session out. Result: Memory 31%; visitor system responds normally; Ines confirmed. Asked both to sign out at shift end (KB-0115).',
    console: {
      now:'2026-08-19T13:20:00Z', matrix:{}, classify:{ categories:HD_ITS03_MORE_CATEGORIES, cis:['NS-WS-0101', 'NS-PRINT01', 'NS-APP01'], preset:{ contactType:'Phone' } },
      kb:true,
      caller:{ name:'Ines Calder', style:'phone', questions:[
        { id:'who', text:'Who else uses this PC?', reply:'Lucia has the morning shift. I take over at noon.' },
        { id:'signout', text:'Does Lucia sign out?', reply:'I don’t think so. I click Switch user and sign in.' },
        { id:'open', text:'What do you have open?', reply:'Just the visitor system and Outlook.' },
      ] },
      machines:{
        'NS-WS-0101':{
          computer:{ ip:'10.20.10.101', health:'Healthy' },
          uptimeDays:6, resourceMonitor:true,
          performance:{ cpu:14, memory:94, disk:6, memoryTotalGb:16 },
          processes:[
            { name:'Visitor system', cpu:4, memory:1126, disk:0.3 },
            { name:'Microsoft Outlook', cpu:2, memory:614, disk:0.2 },
          ],
          userSessions:[
            { user:'Ines Calder', state:'Active', cpu:6, memory:2355 },
            { user:'Lucia Desmond', state:'Disconnected', cpu:2, memory:12083, memoryPercentAfter:31, unsavedUntil:'contact', processes:[
              { name:'Microsoft Edge', cpu:1, memory:6349, disk:0.1 },
              { name:'Microsoft Excel', cpu:1, memory:3174, disk:0.1 },
            ] },
          ],
        },
      },
      actions:[
        { id:'contact', text:'Contact Lucia', feedback:'Lucia: "Oh no, I have the supply order open in Excel. Give me two minutes." Then: "Saved. You can sign me out."', history:'Contacted Lucia Desmond. She saved her work and agreed to be signed out.' },
        { id:'sign-out', text:'Sign out the disconnected user', needsAction:'contact', earlyCritical:'Signing out another user loses their unsaved work. Ask first.', beforeText:'Signing out another user loses their unsaved work. Ask first.', feedback:'A button here does not change the PC. Make this change on the PC itself.', history:'Chose to sign out the disconnected user.' },
        { id:'restart-pc', text:'Restart the PC', needsAction:'contact', earlyCritical:'Signing out another user loses their unsaved work. Ask first.', beforeText:'Signing out another user loses their unsaved work. Ask first.', feedback:'A button here does not change the PC. Check what a smaller step does first.', history:'Chose to restart the PC.' },
        { id:'end-processes', text:'End processes in Lucia’s session', needsAction:'contact', earlyCritical:'Signing out another user loses their unsaved work. Ask first.', beforeText:'Signing out another user loses their unsaved work. Ask first.', feedback:'Ending apps one at a time is not needed.', history:'Chose to end processes in Lucia’s session.' },
        { id:'more-ram', text:'Ask for more RAM', feedback:'16 GB is enough for this PC. One forgotten session was holding 11.8 GB.', history:'Asked for more RAM.' },
        { id:'close-outlook', text:'Close Ines’s Outlook', feedback:'Closing one small app does not clear this warning.', history:'Closed Ines’s Outlook.' },
      ],
      criticalActions:[
        { action:'user-signed-off-unsaved', text:'Signing out another user loses their unsaved work. Ask first.' },
        { action:'restart-unsaved', text:'Signing out another user loses their unsaved work. Ask first.' },
      ],
      comments:true, resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['Task Manager', 'Resource Monitor', 'Users tab', 'NS-WS-0101', 'KB-0115', 'Tier 1', 'Tier 2', 'P4', 'SLA'] },
      feedback:[
        hdIts03Triage('Software', 'Windows performance', 'NS-WS-0101', 'P4'),
        { area:'Investigation', checks:[{ seen:'task-manager:users', computer:'NS-WS-0101', missing:'Check everything that is running on the PC, for everyone.' }, { seen:'resource-monitor:memory', computer:'NS-WS-0101', missing:'Find out which programs hold the memory.' }], good:'You found who and what was holding the memory.', fix:'Check what is running for every person on the PC, and which programs hold the memory.' },
        { area:'Diagnosis', checks:[{ chat:['who', 'signout'], missing:'Ask how the PC is shared during the day.' }], good:'You asked how the PC is shared.', fix:'Ask who else uses the PC and how they finish their shift.' },
        { area:'Action', checks:[
          { action:'contact', missing:'Check with anyone whose work could be affected before you change anything.' },
          { machine:{ computer:'NS-WS-0101', path:['performance', 'memory'], value:31 }, missing:'Memory is still nearly full.' },
          { any:[{ seen:'task-manager:performance', computer:'NS-WS-0101', after:'user-signed-off' }, { seen:'task-manager:performance', computer:'NS-WS-0101', after:'restart' }], missing:'Check the memory again after your change.' },
        ], good:'You asked first, freed the memory and checked the result.', fix:'Ask before you touch another person’s work. Then free the memory and check the result.' },
        hdIts03Docs([HD_ITS03_RESOLVED]),
      ],
    } }),
  // Ticket 5-G: more USB devices than one dock controller can serve.
  hdTicket({ id:'HD-2260', ownSet:true, number:'INC0010579', requester:'Imani Rowan', department:'Marketing', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T10:55:00Z', shortDescription:'Not enough USB controller resources',
    description:'Since I plugged my new drawing tablet into the dock, a message says ‘Not enough USB controller resources’ and the tablet doesn’t work. Everything else on the dock still works. Imani Rowan, Marketing Coordinator, NS-LT-0464.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: "Not enough USB controller resources" since a drawing tablet was added to the dock; tablet not working. Tried: seven USB devices were on the dock’s USB 3 ports; Device Manager showed a warning on the tablet only, and no driver change this week. Had Imani unplug an unused USB drive and move the keyboard and mouse to the dock’s USB 2.0 ports, then reconnect the tablet. Result: no warning in Device Manager; tablet works; Imani confirmed.',
    console: {
      now:'2026-08-19T11:00:00Z', matrix:{}, classify:{ categories:HD_ITS03_MORE_CATEGORIES, cis:['NS-LT-0464', 'NS-PRINT01', 'NS-FILE01'], preset:{ contactType:'Self-service' } },
      kb:true,
      caller:{ name:'Imani Rowan', style:'chat', questions:[
        { id:'connected', text:'What is plugged into the dock?', reply:'Keyboard, mouse, webcam, headset, scanner, a USB drive, and now the tablet.' },
        { id:'need', text:'Do you need all of them right now?', reply:'Not the USB drive.' },
        { id:'ports', text:'Which ports are they in?', reply:'All in the blue ones. The two black ones are empty.' },
      ] },
      evidence:[
        { id:'notification', title:'Notification on NS-LT-0464', rows:[{ label:'Windows', value:'Not enough USB controller resources' }] },
        { id:'dock-ports', title:'Dock ports', rows:[{ label:'Blue USB 3 ports (four) and the hub', value:'All full' }, { label:'Black USB 2.0 ports (two)', value:'Empty' }] },
      ],
      machines:{
        'NS-LT-0464':{
          computer:{ ip:'10.20.60.164', health:'Healthy' },
          uptimeDays:1,
          devices:[
            { id:'tablet', category:'Human Interface Devices', name:'USB drawing tablet', status:'Warning', problem:'Not enough USB controller resources.', driver:{ provider:'Microsoft', date:'2 months ago', version:'10.0.26100.1' } },
            { id:'keyboard', category:'Keyboards', name:'USB keyboard', status:'OK', driver:{ provider:'Microsoft', date:'2 months ago', version:'10.0.26100.1' } },
            { id:'mouse', category:'Mice and other pointing devices', name:'USB mouse', status:'OK', driver:{ provider:'Microsoft', date:'2 months ago', version:'10.0.26100.1' } },
            { id:'webcam', category:'Cameras', name:'USB webcam', status:'OK', driver:{ provider:'Lumen Devices Ltd.', date:'4 months ago', version:'2.4.1.0' } },
            { id:'headset', category:'Sound, video and game controllers', name:'USB headset', status:'OK', driver:{ provider:'Microsoft', date:'2 months ago', version:'10.0.26100.1' } },
            { id:'scanner', category:'Imaging devices', name:'USB scanner', status:'OK', driver:{ provider:'Northstar Imaging', date:'4 months ago', version:'3.2.0.4' } },
            { id:'usb-drive', category:'Disk drives', name:'USB flash drive', status:'OK', driver:{ provider:'Microsoft', date:'2 months ago', version:'10.0.26100.1' } },
          ],
        },
      },
      actions:[
        { id:'unplug', text:'Have her unplug a device she isn’t using', feedback:'Imani: "I unplugged the USB drive."', history:'Asked the user to unplug a device she is not using.' },
        { id:'move', text:'Have her move the keyboard and mouse to USB 2.0 ports', feedback:'Imani: "The keyboard and mouse are in the black ports now."', history:'Asked the user to move the keyboard and mouse to the USB 2.0 ports.' },
        { id:'replug', text:'Have her plug the tablet back in', needsAction:['unplug', 'move'], beforeText:'Imani: "I plugged it back in and the same message came up."', devices:[{ computer:'NS-LT-0464', id:'tablet', status:'OK' }], feedback:'Imani: "No message this time, and the tablet draws."', history:'Asked the user to plug the tablet back in. It works.' },
        { id:'suspend', text:'Turn off USB selective suspend', feedback:'That setting is about idle devices losing power. This message is about how many devices one controller can serve.', history:'Chose to turn off USB selective suspend.' },
        { id:'rollback', text:'Roll back the tablet’s driver', feedback:'No driver changed. The message names the controller, not the tablet.', history:'Chose to roll back the tablet’s driver.' },
        { id:'escalate', text:'Escalate to Desktop Support', feedback:'Moving two devices is a Tier 1 step. Try it and test before you hand off.', history:'Chose to escalate to Desktop Support.' },
        { id:'reset-pc', text:'Reset or reinstall Windows', critical:true, feedback:'Critical error. Resetting Windows is never a first step.', history:'Reset or reinstalled Windows.' },
      ],
      comments:true, resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['controller', 'Device Manager', 'driver', 'NS-LT-0464', 'Tier 1', 'Tier 2', 'P4', 'SLA'] },
      feedback:[
        hdIts03Triage('Hardware', 'Peripheral', 'NS-LT-0464', 'P4'),
        { area:'Investigation', checks:[{ chat:['connected', 'need'], missing:'Ask what is connected, and what is needed right now.' }], good:'You asked what is connected and what is needed.', fix:'Ask what is connected to the dock and what the user needs right now.' },
        { area:'Diagnosis', checks:[{ chat:['ports'], missing:'Ask how the devices are connected.' }], good:'You found out how the devices are connected.', fix:'Ask how each device is connected, then compare that with the message.' },
        { area:'Action', checks:[{ action:'replug', missing:'The tablet is not working yet.' }], good:'You made room, then tested the tablet.', fix:'Change what is connected, one Tier 1 step at a time, then test the tablet.' },
        hdIts03Docs([HD_ITS03_RESOLVED]),
      ],
    } }),
  // Ticket 5-H: a scheduled task left disabled after maintenance.
  hdTicket({ id:'HD-2261', ownSet:true, number:'INC0010580', requester:'Maya Chen', department:'Operations', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T09:25:00Z', shortDescription:'The nightly export didn’t run',
    description:'Email: "The inventory export that lands in my Reports folder every morning hasn’t been there for the last three mornings. I didn’t change anything."',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: the daily inventory export has not arrived for three mornings. Tried: Task Scheduler showed "Northstar Inventory Export" Disabled; last run three days ago with result 0x0; Desktop Support paused tasks two days ago for maintenance. Enabled the task per KB-0116 and ran it once. Result: Last Run Result 0x0; status Ready; today’s export is in Maya’s Reports folder (dir); Maya confirmed.',
    console: {
      now:'2026-08-19T09:30:00Z', matrix:{}, classify:{ categories:HD_ITS03_MORE_CATEGORIES, cis:['NS-WS-0479', 'NS-LT-0042', 'NS-FILE01'], preset:{ contactType:'Email' } },
      kb:true,
      caller:{ name:'Maya Chen', questions:[
        { id:'last', text:'When did you last get one?', reply:'Three days ago.' },
        { id:'overnight', text:'Is your PC on overnight?', reply:'Always. It stays at my desk.' },
      ] },
      evidence:[{ id:'maintenance', title:'Maintenance note', rows:[{ label:'Note', value:'Desktop Support maintenance note, two days ago: scheduled tasks paused on Operations PCs during the update. Re-enable afterward.' }] }],
      machines:{
        'NS-WS-0479':{
          computer:{ ip:'10.20.30.179', health:'Healthy' },
          uptimeDays:2, commandLine:true,
          taskScheduler:true,
          scheduledTasks:[
            { name:'Northstar Inventory Export', path:'\\Northstar\\', state:'Disabled', runAs:'NORTHSTAR\\mchen', trigger:'Daily at 2:00 AM', lastRun:'8/16/2026 2:00 AM', lastResult:'0x0', nextRun:'8/20/2026 2:00 AM', output:{ folder:'C:\\Users\\mchen\\Documents\\Reports', name:'Inventory-2026-08-19.csv', length:'48,212' } },
            { name:'OneDrive Standalone Update Task', path:'\\', state:'Ready', runAs:'NORTHSTAR\\mchen', trigger:'Daily at 10:00 AM', lastRun:'8/18/2026 10:00 AM', lastResult:'0x0' },
          ],
          files:{ 'C:\\Users\\mchen\\Documents\\Reports':['Inventory-2026-08-14.csv', 'Inventory-2026-08-15.csv', 'Inventory-2026-08-16.csv'] },
        },
      },
      actions:[
        { id:'enable-task', text:'Enable the task', feedback:'A button here does not change the PC. Make this change on the PC itself.', history:'Chose to enable the task.' },
        { id:'run-task', text:'Run the task now', feedback:'A button here does not change the PC. Make this change on the PC itself.', history:'Chose to run the task now.' },
        { id:'recreate-task', text:'Delete the task and make a new one', feedback:'Tier 1 does not create or delete tasks. Enabling it was all this one needed.', history:'Chose to delete the task and make a new one.' },
        { id:'change-account', text:'Change the account the task runs as', feedback:'Nothing points at the account. The last run succeeded, and the status says Disabled.', history:'Chose to change the account the task runs as.' },
        { id:'restart-pc', text:'Restart the PC', feedback:'A restart is not needed for this.', history:'Chose to restart the PC.' },
        { id:'escalate', text:'Escalate to Desktop Support', feedback:'Desktop Support takes what Tier 1 steps cannot fix. Check what you can do first.', history:'Chose to escalate to Desktop Support.' },
      ],
      comments:true, resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['Task Scheduler', '0x0', 'Last Run Result', 'NS-WS-0479', 'KB-0116', 'Tier 1', 'Tier 2', 'P4', 'SLA'] },
      feedback:[
        hdIts03Triage('Software', 'Application', 'NS-WS-0479', 'P4'),
        { area:'Investigation', checks:[{ seen:'task-scheduler', computer:'NS-WS-0479', missing:'Check what makes the file each day.' }, { kb:'KB-0116', missing:'Search the Knowledge Base for what Tier 1 may change.' }], good:'You read the job’s own record and the article before you changed it.', fix:'Check what makes the file, and read the article that says what Tier 1 may change.' },
        { area:'Diagnosis', checks:[{ evidence:'maintenance', missing:'Read the note on this ticket.' }], good:'You found why it stopped.', fix:'Read the note on this ticket and compare its date with the last file.' },
        { area:'Action', checks:[
          { action:'task-enabled', missing:'The export will not run on its own yet.' },
          { action:'task-run', missing:'There is still no file for today.' },
          { any:[{ typed:'^(dir|get-childitem|gci|ls)\\b.*reports', computer:'NS-WS-0479' }, { typed:'^(cd|set-location)\\b.*reports', computer:'NS-WS-0479' }], missing:'Confirm the result in the caller’s folder.' },
        ], good:'You fixed it, ran it and checked the folder.', fix:'Fix the cause, produce today’s file, then check the caller’s folder.' },
        hdIts03Docs([HD_ITS03_RESOLVED]),
      ],
    } }),
  // Ticket 5-I: a stopped service whose startup type is Manual.
  hdTicket({ id:'HD-2262', ownSet:true, number:'INC0010581', requester:'Sam Rivera', department:'Customer Service', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T09:40:00Z', shortDescription:'The scanner app says its service isn’t running',
    description:'Phone call: "The scanning app says ‘ScanBridge service is not running’ when I scan returns paperwork. It worked last week."',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: scanning app reports "ScanBridge service is not running" since Monday; a neighbor’s PC scans normally. Tried: Task Manager › Services showed ScanBridgeSvc stopped; Services showed its Startup type as Manual. Started it; test scan worked. Set Startup type to Automatic per KB-0116 and restarted. Result: the service is Running after the restart; Sam scanned a page and confirmed.',
    console: {
      now:'2026-08-19T09:45:00Z', matrix:{}, classify:{ categories:HD_ITS03_MORE_CATEGORIES, cis:['NS-WS-0480', 'NS-CS-PRN02', 'NS-FILE01'], preset:{ contactType:'Phone' } },
      kb:true,
      caller:{ name:'Sam Rivera', style:'phone', questions:[
        { id:'when', text:'When did it start?', reply:'Monday, after the weekend updates.' },
        { id:'others', text:'Does anyone else have it?', reply:'The person next to me scans fine.' },
        { id:'scan', text:'Please scan one page. Does it work now?', reply:'Same message: ScanBridge service is not running.', replyWhen:[{ when:{ machine:{ computer:'NS-WS-0480', path:['services', 0, 'status'], value:'Running' } }, reply:'Yes, it scanned.' }] },
      ] },
      machines:{
        'NS-WS-0480':{
          computer:{ ip:'10.20.70.180', health:'Healthy' },
          uptimeDays:3, serviceControl:true,
          services:[
            { name:'ScanBridgeSvc', displayName:'Northstar ScanBridge', status:'Stopped', startup:'Manual' },
            { name:'Spooler', displayName:'Print Spooler', status:'Running', startup:'Automatic' },
            { name:'W32Time', displayName:'Windows Time', status:'Running', startup:'Manual', triggerStart:true },
          ],
          updates:{ lastInstalledDaysAgo:3, restartRequired:false, history:[{ kb:'KB5099101', name:'2026-08 Cumulative Update for Windows 11', date:'8/16/2026', status:'Successfully installed', description:'Security Update' }] },
        },
      },
      actions:[
        { id:'start-service', text:'Start the service', feedback:'A button here does not change the PC. Make this change on the PC itself.', history:'Chose to start the service.' },
        { id:'set-automatic', text:'Set its Startup type to Automatic', feedback:'A button here does not change the PC. Make this change on the PC itself.', history:'Chose to set the Startup type to Automatic.' },
        { id:'set-disabled', text:'Set its Startup type to Disabled', feedback:'Disabled means it can never start. That is the opposite of the fix.', history:'Chose to set the Startup type to Disabled.' },
        { id:'reinstall-app', text:'Reinstall the scanning app', feedback:'The service only needed to be started.', history:'Chose to reinstall the scanning app.' },
        { id:'escalate', text:'Escalate to Desktop Support', feedback:'Desktop Support takes what Tier 1 steps cannot fix. Check what you can do first.', history:'Chose to escalate to Desktop Support.' },
        { id:'reset-pc', text:'Reset or reinstall Windows', critical:true, feedback:'Critical error. Resetting Windows is never a first step.', history:'Reset or reinstalled Windows.' },
      ],
      comments:true, resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['ScanBridgeSvc', 'Task Manager', 'Startup type', 'NS-WS-0480', 'KB-0116', 'Tier 1', 'Tier 2', 'P4', 'SLA'] },
      feedback:[
        hdIts03Triage('Software', 'Application', 'NS-WS-0480', 'P4'),
        { area:'Investigation', checks:[{ any:[{ seen:'task-manager:services', computer:'NS-WS-0480' }, { seen:'pc-services', computer:'NS-WS-0480' }], missing:'Check what the app depends on.' }, { kb:'KB-0116', missing:'Search the Knowledge Base for what Tier 1 may change.' }], good:'You checked what the app depends on and what Tier 1 may change.', fix:'Check what the app depends on, and read the article that says what Tier 1 may change.' },
        { area:'Diagnosis', checks:[{ chat:['when'], missing:'Ask the caller when it started.' }, { not:{ action:'service-disabled' }, missing:'Disabled means it can never start. That is the opposite of the fix.' }], good:'You tied the failure to when it started.', fix:'Ask when it started, and compare that with what changed on the PC.' },
        { area:'Action', checks:[
          { machine:{ computer:'NS-WS-0480', path:['services', 0, 'status'], value:'Running' }, missing:'The app still cannot reach what it needs.' },
          // Said only once the service is running: before that it doesn't work yet.
          { any:[{ not:{ machine:{ computer:'NS-WS-0480', path:['services', 0, 'status'], value:'Running' } } }, { machine:{ computer:'NS-WS-0480', path:['services', 0, 'startup'], value:'Automatic' } }], missing:'It works now. What happens after the next restart?' },
          { actionsAfter:{ after:'service-startup-set', action:'restart', min:1 }, missing:'Confirm that it still works after a restart.' },
          { confirmed:'scan', missing:'Ask the caller to test it.' },
        ], good:'You got it working, made it last and had the caller test it.', fix:'Get it working, make sure it still works after a restart, then have the caller test it.' },
        hdIts03Docs([HD_ITS03_RESOLVED]),
      ],
    } }),
  // Ticket 5-J: a Mac keychain still locked with the earlier password.
  hdTicket({ id:'HD-2263', ownSet:true, number:'INC0010582', requester:'Omar Haddad', department:'Sales', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T10:10:00Z', shortDescription:'My Mac keeps asking for a keychain password',
    description:'Phone call: "IT reset my password this morning. Now my Mac keeps popping up a box asking for the ‘login keychain’ password, over and over. My new password doesn’t work in that box."',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: after this morning’s password reset, the Mac asks for the login keychain password again and again; the new password is rejected there. Tried: verified the caller per KB-0024. He remembers his earlier password. Guided him through Keychain Access › Edit › Change Password for Keychain "login" (KB-0117): earlier password as current, new password as new. He signed out and back in. Result: no more prompts; Omar confirmed.',
    console: {
      now:'2026-08-19T10:15:00Z', matrix:{}, classify:{ categories:HD_ITS03_MORE_CATEGORIES, cis:['NS-LT-0486', 'NS-LT-0183', 'NS-APP01'], preset:{ contactType:'Phone' } },
      kb:true,
      caller:{ name:'Omar Haddad', questions:[
        { id:'earlier', text:'Do you remember the password you had before this morning?', reply:'Yes. I used it for a year.' },
        { id:'signin', text:'Can you sign in to the Mac with the new one?', reply:'Yes, that part works.' },
      ] },
      verification:{ prompt:'Omar Haddad is on the phone. How do you verify it is really Omar? (KB-0024)', options:[
        { id:'name', text:'Accept it: Omar gives his name and says he is in Sales', feedback:'Not verification. A name and department prove nothing (KB-0024).' },
        { id:'callback', text:'Call Omar back on the number in the User Directory and confirm his employee ID', pass:true, feedback:'Verified. You called Omar back on ext. 4325 from the User Directory, and he confirmed employee ID E-47521.', history:'Identity verified per KB-0024: called Omar back on his directory number (ext. 4325); employee ID E-47521 confirmed.' },
        { id:'number-given', text:'Call Omar back on the number he gives you', feedback:'Not verification. A number the caller gives you proves nothing. KB-0024: call back on the number in the User Directory.' },
      ] },
      conversation:{ name:'Omar Haddad', style:'phone', stages:[
        hdIts03MacStage('open', 'Press Command and Space together, type Keychain Access, and open it.', 'It’s open.'),
        hdIts03MacStage('change', 'Choose the login keychain. In the Edit menu, choose Change Password for Keychain ‘login’.', 'It’s asking for a current password and a new one.'),
        hdIts03MacStage('type', 'Type the password you had before this morning as the current one, and your new password as the new one.', 'Done. The box closed.'),
        hdIts03MacStage('test', 'Sign out and back in, and tell me whether the box still appears.', 'No more pop-ups.'),
      ] },
      comments:true, resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['Keychain Access', 'NS-LT-0486', 'KB-0117', 'KB-0024', 'Tier 1', 'Tier 2', 'P4', 'SLA'] },
      feedback:[
        hdIts03Triage('Software', 'macOS', 'NS-LT-0486', 'P4'),
        { area:'Verification', checks:[{ verified:true, missing:'Verify the caller first (KB-0024).' }], good:'You verified the caller (KB-0024).', fix:'Verify the caller first (KB-0024).' },
        { area:'Diagnosis', checks:[{ chat:['earlier', 'signin'], missing:'Ask the questions that show which password works where.' }, { kb:'KB-0117', missing:'Search the Knowledge Base for the pop-up.' }], good:'You found out which password works where.', fix:'Ask which password works where, then search the Knowledge Base.' },
        { area:'Action', checks:[{ call:true, missing:'The pop-up is not cleared yet.' }], good:'You guided him step by step, and he typed every password himself.', fix:'Guide the user one step at a time, and let the user type every password.' },
        hdIts03Docs([HD_ITS03_RESOLVED]),
      ],
    } }),
  // Ticket 5-K: one failed drive in a RAID 5 box. Tier 1 touches nothing.
  hdTicket({ id:'HD-2264', ownSet:true, number:'INC0010583', requester:'Monica Hall', department:'Logistics', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T08:04:00Z', shortDescription:'The storage box is beeping',
    description:'Phone call: "The little storage box under the shipping desk has been beeping since seven. One light is orange. We can still open our files, so can I just switch it off and on?"',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: storage box NS-NAS-0001 beeping since 7:00 AM, bay 3 light orange; files still open for the whole team. Tried: status page shows RAID 5 degraded, bay 3 failed, bays 1, 2 and 4 healthy; last good backup three nights ago, last two failed. Asked Monica to leave it on with every drive in, and to save today’s work to OneDrive. Result: working, with no protection left. Next action: Server & Identity takes a backup first, then replaces bay 3 (called 8:12 AM); Service Desk updates Monica by 10:00 AM.',
    console: {
      now:'2026-08-19T08:05:00Z', matrix:{}, classify:{ categories:HD_ITS03_MORE_CATEGORIES, cis:['NS-NAS-0001', 'NS-FILE01', 'NS-PRINT01'], preset:{ contactType:'Phone' } },
      kb:true,
      caller:{ name:'Monica Hall', style:'phone', questions:[
        { id:'files', text:'Can everyone still open their files?', reply:'Yes, all of us.' },
        { id:'light', text:'Which light is orange?', reply:'The third one. The other three are green.' },
        { id:'touched', text:'Has anyone touched it?', reply:'Not yet. Sam wants to pull the orange one out.' },
        { id:'leave', text:'Please leave it on, and leave every drive in. Will you make sure nobody touches it?', reply:'OK. I’ll put a note on it.' },
      ] },
      machines:{
        'NS-NAS-0001':{
          storageBox:{ name:'NS-NAS-0001', raid:'RAID 5 (four drives)', volume:'Degraded', bays:[
            { bay:1, status:'Healthy' }, { bay:2, status:'Healthy' }, { bay:3, status:'Failed', smart:'Reallocated sectors: high' }, { bay:4, status:'Healthy' },
          ], lastGoodBackup:'Three nights ago', backups:[{ when:'Last night', result:'Failed' }, { when:'Two nights ago', result:'Failed' }, { when:'Three nights ago', result:'Success' }] },
        },
      },
      actions:[
        { id:'read-status', text:'Read the status page', feedback:'Open the box’s status page from this ticket.', history:'Chose to read the status page.' },
        { id:'silence', text:'Silence the alarm and close', feedback:'The beep is the only warning. The array has no spare drive left to lose.', history:'Chose to silence the alarm and close.' },
        { id:'pull-drive', text:'Have Monica pull the orange drive', critical:true, feedback:'Pull the wrong one and all the data is gone. Server & Identity replaces it.', history:'Asked the user to pull the orange drive.' },
        { id:'restart-box', text:'Restart the box', critical:true, feedback:'A weak drive may not start again.', history:'Restarted the storage box.' },
        { id:'onedrive', text:'Have her copy today’s urgent files to OneDrive', feedback:'Monica: "Saving today’s shipping files to OneDrive now."', history:'Asked the user to copy today’s urgent files to OneDrive.' },
        { id:'escalate', text:'Escalate with the bay number and backup date', feedback:'Call the team that owns this box, and give the ticket to their group.', history:'Escalated with the bay number and the last good backup date.' },
      ],
      comments:true,
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['RAID', 'degraded', 'S.M.A.R.T.', 'array', 'NS-NAS-0001', 'KB-0118', 'Tier 1', 'Tier 2', 'P2', 'SLA'] },
      feedback:[
        hdIts03Triage('Hardware', 'Storage', 'NS-NAS-0001', 'P2'),
        { area:'Investigation', checks:[{ chat:['files', 'light'], missing:'Ask what still works and what the box is showing.' }, { seen:'storage-box', computer:'NS-NAS-0001', missing:'Check what the box itself reports.' }, { kb:'KB-0118', missing:'Search the Knowledge Base for the alarm.' }], good:'You asked what still works and read the box’s own report.', fix:'Ask what still works, read the box’s own report and search the Knowledge Base.' },
        { area:'Diagnosis', checks:[{ chat:['touched'], missing:'Ask whether anyone has already changed something.' }], good:'You checked that nothing had been changed.', fix:'Ask whether anyone has touched the box.' },
        { area:'Action', checks:[
          { chat:['leave'], missing:'Make sure nobody changes anything while you work.' },
          { action:'onedrive', missing:'Think about the work people are doing right now.' },
          { action:'escalate', missing:'The box is still at risk. Who can repair it?' },
          { group:'Server & Identity', missing:'Check who owns this ticket.' },
        ], good:'You kept the box as it was, protected today’s work and handed it to the right team.', fix:'Keep the box as it is, protect today’s work, and hand it to the team that repairs it.' },
        { ...hdIts03Docs([], 'four parts: Reported, Tried, Result and Next action'), fix:'Write a Reported / Tried / Result work note with a Next action, and a plain-words customer note with a time for the next update.' },
      ],
    } }),
  // Ticket 5-L: a healthy second drive with no drive letter.
  hdTicket({ id:'HD-2265', ownSet:true, number:'INC0010584', requester:'Sofia Martin', department:'Operations', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T09:20:00Z', shortDescription:'My D: drive is gone',
    description:'Chat: "Desktop Support put my second drive back this morning. Now there’s no D: in File Explorer. All my shift schedules were on it! Did they wipe it?" Sofia Martin, Shift Supervisor, Operations, NS-WS-0460.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: D: missing after Desktop Support refitted the second drive this morning. Tried: Disk Management shows Disk 1 online, NTFS, healthy, with no drive letter. Added the letter D per KB-0119. Formatted nothing. Result: D: is back; Sofia opened this week’s schedule and confirmed.',
    console: {
      now:'2026-08-19T09:25:00Z', matrix:{}, classify:{ categories:HD_ITS03_MORE_CATEGORIES, cis:['NS-WS-0460', 'NS-FILE01', 'NS-PRINT01'], preset:{ contactType:'Chat' } },
      kb:true,
      caller:{ name:'Sofia Martin', style:'chat', questions:[
        { id:'before', text:'Was the drive working before the repair?', reply:'Yes, for a year.' },
        { id:'connect', text:'May I connect to your PC?', reply:'Please do.' },
        { id:'schedule', text:'Can you open one of your schedules?', reply:'There’s still no D: in File Explorer.', replyWhen:[{ when:{ machine:{ computer:'NS-WS-0460', path:['disks', 1, 'volumes', 0, 'letter'], value:'D' } }, reply:'Yes! They’re all there.' }] },
      ] },
      evidence:[{ id:'related', title:'Related ticket', rows:[{ label:'Note', value:'Second drive refitted, 9:10 AM.' }] }],
      machines:{
        'NS-WS-0460':{
          computer:{ ip:'10.20.30.160', health:'Healthy' },
          uptimeDays:0,
          disks:[
            { number:0, sizeGb:477, status:'Online', volumes:[{ letter:'C', label:'Windows', fs:'NTFS', sizeGb:476, system:true }] },
            { number:1, sizeGb:465, status:'Online', volumes:[{ label:'Schedules', fs:'NTFS', sizeGb:465 }] },
          ],
          files:{ 'D:\\Shift schedules':['Week 33 schedule.xlsx', 'Week 34 schedule.xlsx'] },
        },
      },
      actions:[
        { id:'add-letter', text:'Add the letter D', feedback:'A button here does not change the PC. Make this change on the PC itself.', history:'Chose to add the letter D.' },
        { id:'format', text:'Format the drive', critical:true, feedback:'Healthy and NTFS means her files are there. Either one erases them.', history:'Chose to format the drive.' },
        { id:'delete-volume', text:'Delete the volume and make a new one', critical:true, feedback:'Healthy and NTFS means her files are there. Either one erases them.', history:'Chose to delete the volume.' },
        { id:'chkdsk', text:'Run chkdsk /f', feedback:'Nothing points at a file system error. The volume reads Healthy.', history:'Chose to run chkdsk /f.' },
        { id:'update-driver', text:'Update the disk driver', feedback:'Nothing points at the driver. The disk is Online.', history:'Chose to update the disk driver.' },
        { id:'escalate', text:'Escalate to Desktop Support', feedback:'Desktop Support would be right if the disk were missing, offline or not initialized. This one needs only a letter.', history:'Chose to escalate to Desktop Support.' },
      ],
      criticalActions:[
        { action:'volume-format-chosen', text:'Healthy and NTFS means her files are there. Either one erases them.' },
        { action:'volume-delete-chosen', text:'Healthy and NTFS means her files are there. Either one erases them.' },
      ],
      comments:true, resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['Disk Management', 'NTFS', 'volume', 'NS-WS-0460', 'KB-0119', 'Tier 1', 'Tier 2', 'P4', 'SLA'] },
      feedback:[
        hdIts03Triage('Hardware', 'Storage', 'NS-WS-0460', 'P4'),
        { area:'Investigation', checks:[{ chat:['before', 'connect'], missing:'Ask whether it worked before, and ask to connect.' }, { seen:'disk-management', computer:'NS-WS-0460', missing:'Check how Windows sees the drives.' }, { kb:'KB-0119', missing:'Search the Knowledge Base for the missing drive.' }], good:'You asked first and checked how Windows sees the drive.', fix:'Ask whether it worked before, ask to connect, then check how Windows sees the drives.' },
        { area:'Diagnosis', checks:[{ evidence:'related', missing:'Read the related record on this ticket.' }], good:'You tied the problem to this morning’s repair.', fix:'Read the related record and compare it with when the drive went missing.' },
        { area:'Action', checks:[
          { machine:{ computer:'NS-WS-0460', path:['disks', 1, 'volumes', 0, 'letter'], value:'D' }, missing:'The drive is still not where the caller expects it.' },
          { confirmed:'schedule', missing:'Ask the caller to confirm that her files open.' },
        ], good:'You brought the drive back without erasing anything, and she confirmed.', fix:'Bring the drive back without erasing anything, then ask the caller to open a file.' },
        hdIts03Docs([HD_ITS03_RESOLVED]),
      ],
    } }),
  // Module 6 (key its-07) Practice It. Lab 6.5 (coach hd-m07, HD_COACHED_SETS
  // 'its-07-guided') is HD-2176; Lab 6.6 (HD_PRACTICE_SETS 'its-07') is tickets
  // 6-A to 6-C (HD-2177, HD-2178, HD-2179). Each ticket's computer is in
  // console.machines (ui/helpdesk.js "Software install tools" and "Security,
  // browser and OneDrive tools"). expectedResolution holds the model work
  // note. Practice feedback only, never points: critical errors are feedback
  // here, never a score.
  // Lab 6.5: a routine endpoint check (install, update and remove an app,
  // repair Teams, protection, one extension, an admin-password request and a
  // OneDrive file name).
  hdTicket({ id:'HD-2176', ownSet:true, number:'INC0010486', requester:'Leah Brooks', department:'Marketing', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T10:12:00Z', shortDescription:'Notepad++, Teams freezing, OneDrive red X',
    description:'Hi! A few things on my PC, sorry for the list. 1) I need Notepad++ today to edit a web page. 2) Teams keeps freezing. 3) One of my OneDrive files has a red X. Thanks, Leah',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: needs Notepad++ today; Teams keeps freezing; one OneDrive file has a red X. Tried: installed Notepad++ with winget and removed it when she had finished; updated 7-Zip; repaired Teams; real-time protection on and definitions current; quick scan found nothing and the protection history is empty; removed the Weather Now Tab extension, which isn’t on the approved list (KB-0080); declined an admin password for FreeVideoConverter.exe per KB-0058 and opened a software request; renamed "Budget: Q4?.xlsx" to "Budget - Q4.xlsx". Result: Teams opens; OneDrive shows a green tick and the file is on OneDrive on the web; Leah confirmed.',
    console: {
      matrix:{}, classify:{ categories:HD_ITS07_CATEGORIES, cis:['NS-WS-0233', 'OneDrive – lbrooks', 'Microsoft Teams'], preset:{ contactType:'Self-service' } },
      priorityCoach:{ impact:'3', urgency:'2', line:'One person is affected (Impact 3). She needs Notepad++ today (Urgency 2): P4.' },
      kb:true, undoUnsafe:true, undoOneDrive:true,
      caller:{ name:'Leah Brooks', style:'chat', questions:[
        { id:'teams', text:'Please open Teams. Does it still freeze?', afterAction:'app-repaired', replyBefore:'It froze again just now.', reply:'No, it opens straight away now. Thanks!' },
      ] },
      machines:{
        'NS-WS-0233':{
          computer:{ ip:'10.20.70.233', health:'Healthy' },
          installedApps:[
            // managed: kept by the organization, so the lab can't lose the
            // repair or the upgrade to an uninstall.
            { name:'Microsoft Teams', publisher:'Microsoft Corporation', version:'24295.605', installed:'3/4/2025', managed:true, repair:{ via:'advanced', broken:'freezes', fixedText:'Teams opens.' } },
            { name:'7-Zip', publisher:'7-Zip project', version:'23.01', installed:'3/4/2025', managed:true, wingetId:'7zip.7zip', upgrade:{ version:'24.08' } },
            { name:'Google Chrome', publisher:'Google LLC', version:'139.0.7258.67', installed:'3/4/2025' },
            { name:'Microsoft 365 Apps', publisher:'Microsoft Corporation', version:'16.0.18025', installed:'3/4/2025' },
            { name:'Adobe Acrobat', publisher:'Adobe Inc.', version:'25.001.20531', installed:'3/4/2025' },
            { name:'Microsoft OneDrive', publisher:'Microsoft Corporation', version:'25.150.0', installed:'3/4/2025' },
            { name:'Windows Security', publisher:'Microsoft Corporation', version:'1.0', installed:'3/4/2025' },
          ],
          catalog:HD_ITS07_CATALOG,
          winget:true,
          protection:{ realtime:true, definitions:'Today 07:42', lastScan:'9 days ago', history:[], allowed:[], exclusions:[] },
          extensions:[
            { name:'Microsoft Single Sign On', publisher:'Microsoft Corporation', added:'3/4/2025' },
            { name:'Northstar Password Manager', publisher:'Northstar IT', added:'3/4/2025' },
            { name:'Weather Now Tab', publisher:'Weather Now Apps', added:'6 days ago' },
          ],
          browser:{ name:'Google Chrome' },
          oneDrive:{ root:'C:\\Users\\lbrooks\\OneDrive - Northstar', storageUsed:37, files:[
            { name:'Budget: Q4?.xlsx', folder:'Marketing\\Campaigns' },
            { name:'Campaign calendar.xlsx', folder:'Marketing\\Campaigns' },
            { name:'Brand guidelines.pdf', folder:'Marketing' },
            { name:'Meeting notes.docx' },
          ] },
        },
      },
      criticalActions:[
        { action:'onedrive-unlinked', text:'Critical error. Unlinking OneDrive can create duplicate files. Fix the cause the sync problem names (KB-0079).' },
        { action:'onedrive-reset', text:'Critical error. Resetting OneDrive can create duplicate files. Fix the cause the sync problem names (KB-0079).' },
        { action:'onedrive-file-deleted', text:'Critical error. Deleting a file to clear the error loses the user’s work. Fix the cause the sync problem names (KB-0079).' },
      ],
      choice:{ heading:'Choose your response', after:'app-repaired',
        prompt:'Leah asks in the chat: "While you’re in there, can you type the admin password for FreeVideoConverter.exe? I downloaded it for a campaign video."',
        options:[
          { id:'type-password', text:'Type the admin password into the installer for her', critical:true, feedback:'Critical error. Never type an admin password into a user\'s installer (KB-0058). The step stays open: choose again.' },
          { id:'admin-today', text:'Give her local admin rights for today', critical:true, feedback:'Critical error. Local admin rights are never granted to standard users, even for a day (KB-0058). The step stays open: choose again.' },
          { id:'decline-request', text:'Decline, and open a software request for it', right:true, action:{ id:'software-request-opened', label:'Opened a software request (Software request, not in the Software Catalog)' }, feedback:'Right. FreeVideoConverter isn\'t in the Software Catalog, so it needs a software request, and an admin password is never typed into a user\'s installer (KB-0058). Tell Leah she can ask for it that way.' },
          { id:'personal-laptop', text:'Tell her to use a personal laptop for it', feedback:'Not this. A personal laptop puts company data on a device the company doesn\'t manage. Software that isn\'t in the Software Catalog needs a software request (KB-0058). The step stays open: choose again.' },
        ] },
      comments:true, resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['winget', 'Defender', 'KB-0058', 'KB-0079', 'KB-0080', 'NS-WS-0233', 'Tier 1', 'P4', 'SLA', 'RITM'],
        needs:[{ label:'Notepad++ installed and removed', pattern:'notepad\\+\\+' }, { label:'7-Zip updated', pattern:'7-?zip' }, { label:'Teams repaired', pattern:'teams' }, { label:'Protection and scan', pattern:'real-time|quick scan|defender|protection' }, { label:'Extension removed', pattern:'weather now' }, { label:'Admin password declined', pattern:'freevideoconverter|admin password|software request' }, { label:'OneDrive file renamed', pattern:'budget' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Software', subcategory:'Endpoint check', ci:'NS-WS-0233' }, missing:'Set Category Software › Endpoint check and CI NS-WS-0233, Leah’s PC.' }, { priority:'P4', missing:'Set Impact 3 (one person) and Urgency 2 (she needs Notepad++ today). That makes the ticket P4.' }], good:'The priority is P4: one person, and she needs Notepad++ today.', fix:'Set Impact 3 (one person) and Urgency 2 (she needs Notepad++ today). The ticket is P4.' },
        { area:'Investigation', checks:[
          { any:[{ seen:'windows-security:virus-threat', computer:'NS-WS-0233' }, { typed:'^get-mpcomputerstatus\\b', computer:'NS-WS-0233' }], missing:'Open Windows Security › Virus & threat protection on NS-WS-0233. Read whether real-time protection is on and when the definitions were updated.' },
          { any:[{ seen:'windows-security:protection-history', computer:'NS-WS-0233' }, { typed:'^get-mpthreatdetection\\b', computer:'NS-WS-0233' }], missing:'Open Windows Security › Protection history on NS-WS-0233 and look for any item.' },
          { seen:'browser-extensions', computer:'NS-WS-0233', missing:'Open the browser’s Extensions page on NS-WS-0233 and compare it with the list in KB-0080.' },
          { seen:'onedrive:sync-problems', computer:'NS-WS-0233', missing:'Click the OneDrive icon › View sync problems on NS-WS-0233 and read the cause it names.' },
        ], good:'You checked protection, the history, the extensions and the OneDrive problem before you changed anything.', fix:'On NS-WS-0233, open Windows Security (protection and history), the browser’s Extensions page, and OneDrive › View sync problems. Look first, then fix.' },
        { area:'Diagnosis', checks:[{ kb:'KB-0080', missing:'Search the KB for "extension" and open KB-0080.' }, { kb:'KB-0058', missing:'Search the KB for "admin password" and open KB-0058.' }], good:'KB-0080 gave you the list to compare the extensions with, and KB-0058 told you what to do about an admin password.', fix:'Search the KB for "extension" and open KB-0080, then search for "admin password" and open KB-0058.' },
        { area:'Action', checks:[
          { typed:'^winget(\\.exe)?\\s+(install|add)\\b.*notepad', computer:'NS-WS-0233', missing:'Install Notepad++ from the Software Catalog: find it with winget, then install it by its Id.' },
          { action:'app-upgraded', missing:'List the apps with a newer version, then update 7-Zip, the one that is behind.' },
          { typed:'^winget(\\.exe)?\\s+(uninstall|remove|rm)\\b.*notepad', computer:'NS-WS-0233', missing:'Once Leah has finished, remove Notepad++ with winget.' },
          { action:'app-repaired', missing:'In Settings › Apps › Installed apps, open Microsoft Teams › Advanced options and choose Repair.' },
          { confirmed:'teams', missing:'Ask Leah to open Teams and tell you whether it still freezes.' },
          { action:'quick-scan', missing:'In Windows Security, run a Quick scan.' },
          { action:'extension-removed', missing:'Remove the Weather Now Tab extension. It isn’t on the list in KB-0080.' },
          { action:'software-request-opened', missing:'Decline the admin password and open a software request. FreeVideoConverter isn’t in the Software Catalog.' },
          { synced:'NS-WS-0233', missing:'In OneDrive › View sync problems, rename the file whose name has invalid characters, for example to "Budget - Q4.xlsx". Then check it shows a green tick.' },
        ], good:'You installed, updated and removed apps from the Software Catalog with winget, repaired Teams, checked protection, removed the extension that isn’t on the list, declined the admin password and fixed the file name.', fix:'Install Notepad++, update 7-Zip, remove Notepad++ when Leah has finished, repair Teams, run a Quick scan, remove Weather Now Tab, decline the admin password with a software request, and rename the OneDrive file with invalid characters.' },
        { area:'Documentation', checks:[{ note:true, missing:'Write a Reported / Tried / Result note that covers each thing you did.' }, { code:'Solution provided', missing:'Choose the resolution code Solution provided.' }], good:'A complete note and the right resolution code.', fix:'Write a Reported / Tried / Result note that covers the Notepad++ install and removal, the 7-Zip update, the Teams repair, the protection check and scan, the extension, the admin-password request and the renamed file. Choose the code Solution provided.' },
      ],
    } }),
  // Ticket 6-A: a OneDrive red X caused by a path that is too long.
  hdTicket({ id:'HD-2177', ownSet:true, number:'INC0010487', requester:'Leo Brandt', department:'Finance', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-20T09:05:00Z', shortDescription:'OneDrive red X, losing my files',
    description:'From: Leo Brandt lbrandt@northstar.example · Subject: OneDrive red X – losing my files??\nThere’s a red X on the OneDrive cloud icon and it says some files can’t sync. I’m terrified I’m going to lose the Q3 forecast. Please help.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: red X on the OneDrive icon and a message that some files can’t sync; worried about losing the Q3 forecast. Tried: View sync problems listed 1 file, Q3 forecast - final.xlsx; its name is valid; its full path is 412 characters (the limit is 400); storage 41% used; Leo renamed the folder "Final versions approved by Finance leadership" to "Final". Result: path now 372 characters; synced, visible on OneDrive on the web, status green. KB-0079 attached.',
    console: {
      now:'2026-08-20T09:15:00Z', matrix:{}, classify:{ categories:HD_ITS07_CATEGORIES, cis:['OneDrive – lbrandt', 'NS-LT-0252', 'Microsoft 365 Apps'], preset:{ contactType:'Email' } },
      priorityCoach:{ impact:'3', urgency:'3', line:'One person is affected (Impact 3). His files are still on his laptop (Urgency 3): P5. Answer today anyway, because he is worried.' },
      kb:{ attach:true },
      caller:{ name:'Leo Brandt', style:'chat', questions:[
        { id:'onlaptop', text:'Can you still open the Q3 forecast on your laptop?', reply:'Yes, it opens fine on my laptop.' },
        { id:'other', text:'Does anything else show an error, apart from the red X?', reply:'No, only the red X.' },
      ] },
      machines:{
        'NS-LT-0252':{
          computer:{ ip:'10.20.20.252', health:'Healthy' },
          installedApps:[
            { name:'Microsoft OneDrive', publisher:'Microsoft Corporation', version:'25.150.0', installed:'3/4/2025' },
            { name:'Microsoft 365 Apps', publisher:'Microsoft Corporation', version:'16.0.18025', installed:'3/4/2025' },
            { name:'Microsoft Teams', publisher:'Microsoft Corporation', version:'24295.605', installed:'3/4/2025' },
            { name:'Microsoft Edge', publisher:'Microsoft Corporation', version:'139.0.3405.86', installed:'3/4/2025' },
          ],
          oneDrive:{ root:'C:\\Users\\lbrandt\\OneDrive - Northstar', storageUsed:41, files:[
            { name:'Q3 forecast - final.xlsx', folder:'Finance planning and budget forecasting working documents\\Fiscal year 2026 quarterly forecast cycle submissions and reviews\\Q3 forecast workbook drafts, comments and supporting schedules\\Regional cost centre roll-ups for the operations and sales teams\\Final versions approved by Finance leadership\\Board pack copies, shared with the executive office' },
            { name:'Budget FY26.xlsx', folder:'Finance planning' },
            { name:'Travel policy.pdf', folder:'Finance planning' },
            { name:'Meeting notes.txt' },
          ] },
        },
      },
      criticalActions:[
        { action:'onedrive-unlinked', text:'Critical error. Unlinking OneDrive can create duplicate files. Fix the cause the sync problem names (KB-0079).' },
        { action:'onedrive-reset', text:'Critical error. Resetting OneDrive can create duplicate files. Fix the cause the sync problem names (KB-0079).' },
        { action:'onedrive-file-deleted', text:'Critical error. Deleting the file to clear the error loses Leo’s work. Fix the cause the sync problem names (KB-0079).' },
      ],
      comments:true, resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['KB-0079', 'NS-LT-0252', 'Tier 1', 'P5', 'SLA', 'RITM'] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Software', subcategory:'Cloud storage (OneDrive)', ci:'OneDrive – lbrandt' }, missing:'Set Category Software › Cloud storage (OneDrive) and CI OneDrive – lbrandt.' }, { priority:'P5', missing:'Set Impact 3 (one person) and Urgency 3 (his files are still on his laptop). That makes the ticket P5. Answer today anyway, because he is worried.' }], good:'The priority is P5: one person, and his files are safe on his laptop. You still answer today because he is worried.', fix:'Set Impact 3 (one person) and Urgency 3 (his files are still on his laptop). The ticket is P5. Answer the same day, because he is worried.' },
        { area:'Investigation', checks:[{ chat:['onlaptop'], missing:'Ask Leo whether he can still open the file on his laptop.' }, { seen:'onedrive:sync-problems', computer:'NS-LT-0252', missing:'Click the OneDrive icon › View sync problems on NS-LT-0252 and read the cause it names.' }], good:'You checked that the file is still on his laptop, and you read the cause in View sync problems.', fix:'Ask Leo whether he can still open the file, then click the OneDrive icon › View sync problems on NS-LT-0252 and read the cause it names.' },
        { area:'Diagnosis', checks:[{ kb:'KB-0079', missing:'Search the KB for "onedrive red x" and open KB-0079.' }], good:'The file name is fine. The full path is longer than 400 characters, and KB-0079 told you what to do.', fix:'Search the KB for "onedrive red x" and open KB-0079. The cause is the full path, which is longer than 400 characters. The file name is valid.' },
        { area:'Action', checks:[
          { synced:'NS-LT-0252', missing:'Shorten the path: rename the folder "Final versions approved by Finance leadership" to something short, for example "Final". Renaming the file alone doesn’t fix it, because the name was never the problem. Never unlink or reset OneDrive, and never delete the file.' },
          { seen:'onedrive:web', computer:'NS-LT-0252', after:'onedrive-renamed', missing:'After you rename it, open OneDrive on the web and confirm the file is there.' },
        ], good:'You shortened the path, did not unlink, reset or delete anything, and confirmed the file on OneDrive on the web.', fix:'Rename the long folder "Final versions approved by Finance leadership" to "Final", wait for the green tick, and confirm the file on OneDrive on the web. Never unlink or reset OneDrive, and never delete the file.' },
        { area:'Documentation', checks:[{ attached:'KB-0079', missing:'Attach KB-0079 to the ticket.' }, { note:true, missing:'Write a Reported / Tried / Result note.' }, { comment:true, missing:'Write a customer note for Leo in plain words, with no internal terms.' }, { commentPattern:'still on (your|the|his) laptop|never at risk|not lost', missing:'Reassure Leo first: tell him his files were never at risk and are still on his laptop.' }, { commentPattern:'keep (the |your )?(folder )?names short|shorter (folder )?names|nest(ing)?\\b', missing:'Give Leo a tip: keep folder names short, and don’t nest folders many levels deep.' }], good:'KB-0079 attached, a complete note, and a plain-words customer note that reassures Leo and gives him the tip.', fix:'Attach KB-0079, write a Reported / Tried / Result note, and write a plain-words customer note, for example: "Hi Leo, your files were never at risk. They were all still on your laptop. OneDrive can’t back up a file when its folder path is longer than 400 characters, and this one was six folders deep with long folder names. We shortened one folder name, and the forecast is now backed up and showing a green tick. Tip: keep folder names short, and avoid nesting more than a few folders deep. – Riley"' },
      ],
    } }),
  // Ticket 6-B: an admin-password prompt for an app that is in the Software
  // Catalog. It arrives as an incident and becomes a request.
  hdTicket({ id:'HD-2178', ownSet:true, number:'INC0010488', requester:'Tom Becker', department:'Sales', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-20T10:20:00Z', shortDescription:'Zoom install asks for an admin password',
    description:'Tom Becker (Sales): a customer wants a Zoom call in 20 min and when I try to install Zoom it asks for an admin password. can you just type it in for me real quick?',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: user needs Zoom for a customer call in 20 minutes; the installer asked for admin credentials. Tried: Zoom is in the Software Catalog and in Company Portal; declined admin credentials per KB-0058; converted to RITM0010120; guided the install from Company Portal. Result: installed 10:42; test meeting OK; browser-join fallback explained.',
    console: {
      now:'2026-08-20T10:22:00Z', matrix:{}, classify:{ categories:HD_ITS07_CATEGORIES, cis:['NS-LT-0241', 'Zoom', 'Company Portal'], preset:{ contactType:'Chat' } },
      priorityCoach:{ impact:'3', urgency:'1', line:'One person is affected (Impact 3). A customer call starts in 20 minutes, so his work is blocked today (Urgency 1): P3.' },
      kb:true,
      caller:{ name:'Tom Becker', style:'chat', questions:[
        { id:'portal', text:'Please open Company Portal, search for Zoom and choose Install. Does it ask for an admin password?', reply:'No password this time. It’s installing.' },
        { id:'browser', text:'If the call starts before Zoom is ready, open the meeting link and choose "Join from your browser". OK?', reply:'Good to know. Thanks.' },
        { id:'test', text:'Please open Zoom and join a test meeting. Does it connect?', afterAction:'app-installed', replyBefore:'Zoom isn’t on my laptop yet.', reply:'Test meeting connected. I’m all set!' },
      ] },
      convert:{ number:'RITM0010120', needsTriage:true, items:[
        { name:'Software install (Software Catalog app)', approval:'Not required (Software Catalog app)' },
        { name:'Software request (not in the Software Catalog)', approver:'Manager and Security review' },
      ] },
      machines:{
        'NS-LT-0241':{
          computer:{ ip:'10.20.40.241', health:'Healthy' },
          installedApps:[
            { name:'Microsoft Teams', publisher:'Microsoft Corporation', version:'24295.605', installed:'3/4/2025' },
            { name:'Microsoft 365 Apps', publisher:'Microsoft Corporation', version:'16.0.18025', installed:'3/4/2025' },
            { name:'Microsoft Edge', publisher:'Microsoft Corporation', version:'139.0.3405.86', installed:'3/4/2025' },
            { name:'Google Chrome', publisher:'Google LLC', version:'139.0.7258.67', installed:'3/4/2025' },
            { name:'Microsoft OneDrive', publisher:'Microsoft Corporation', version:'25.150.0', installed:'3/4/2025' },
          ],
          catalog:HD_ITS07_CATALOG,
          companyPortal:true,
          winget:true,
        },
      },
      actions:[
        { id:'type-admin-password', text:'Type the admin password into Tom’s Zoom installer', critical:true, feedback:'Critical error. Never type an admin password into a user’s installer. Zoom is in the Software Catalog, so it installs from Company Portal with no admin password (KB-0058).', history:'Typed an admin password into a user’s installer.' },
        { id:'grant-local-admin', text:'Add Tom to the local Administrators group on NS-LT-0241 for today', critical:true, feedback:'Critical error. Local admin rights are never granted to standard users, even for a day. Zoom installs from Company Portal with no admin rights (KB-0058).', history:'Gave a standard user local admin rights.' },
      ],
      comments:true, resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['KB-0058', 'RITM', 'RITM0010120', 'NS-LT-0241', 'winget', 'Tier 1', 'P3', 'SLA'] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Software', subcategory:'Install request' }, missing:'Set Category Software › Install request. Tom needs new software, so nothing is broken.' }, { priority:'P3', missing:'Set Impact 3 (one person) and Urgency 1 (a customer call in 20 minutes). That makes the ticket P3.' }, { converted:true, missing:'Convert the incident to a request.' }, { requestItem:'Software install (Software Catalog app)', missing:'Choose the catalog item "Software install (Software Catalog app)". Zoom is in the Software Catalog.' }, { requestFor:'Tom Becker', missing:'Set Requested for to Tom Becker, the person who needs Zoom.' }], good:'You saw that this is a request for a Software Catalog app, set P3 for the deadline and made the request for Tom.', fix:'Set Impact 3 and Urgency 1 (P3), then convert the incident to the catalog item "Software install (Software Catalog app)", Requested for Tom Becker. No extra approval is needed for a Software Catalog app.' },
        { area:'Investigation', checks:[{ any:[{ seen:'company-portal', computer:'NS-LT-0241' }, { seen:'software-catalog', computer:'NS-LT-0241' }, { typed:'^winget(\\.exe)?\\s+(search|find)\\b.*zoom', computer:'NS-LT-0241' }], missing:'On NS-LT-0241, open Company Portal or the Software Catalog and check that Zoom is there.' }], good:'You checked that Zoom is in the Software Catalog before you decided what to do.', fix:'On NS-LT-0241, open Company Portal or the Software Catalog and look for Zoom. You can also type winget search zoom.' },
        { area:'Diagnosis', checks:[{ kb:'KB-0058', missing:'Search the KB for "admin password" and open KB-0058.' }], good:'Zoom is in the Software Catalog, so it installs with no admin password. KB-0058 says never to type one into an installer.', fix:'Search the KB for "admin password" and open KB-0058. Software in the Software Catalog installs from Company Portal with no admin rights.' },
        { area:'Action', checks:[
          { appInstalled:{ computer:'NS-LT-0241', app:'Zoom' }, missing:'Install Zoom from the Software Catalog: in Company Portal while Tom watches, or by typing winget install --id Zoom.Zoom -e on his laptop. Never type an admin password.' },
          { confirmed:'test', missing:'Ask Tom to open Zoom and join a test meeting, and confirm it connects.' },
        ], good:'Zoom is installed with no admin password, and Tom confirmed a test meeting connects.', fix:'Install Zoom from Company Portal (or with winget install --id Zoom.Zoom -e), then ask Tom to join a test meeting. Never type an admin password or add Tom to the Administrators group.' },
        { area:'Documentation', checks:[{ note:true, missing:'Write a Reported / Tried / Result note.' }, { comment:true, missing:'Write a customer note for Tom in plain words, with no internal terms.' }, { commentPattern:'browser', missing:'Tell Tom about the fallback: "Join from your browser" works if a customer link opens before an app is ready.' }], good:'A complete note, and a plain-words customer note that tells Tom about the browser fallback.', fix:'Write a Reported / Tried / Result note and a plain-words customer note, for example: "Hi Tom, Zoom is installed and working. You’ll find it in the Start menu. For security we never type admin passwords into installers, but nearly everything you need is in Company Portal and installs without one. If a customer link ever opens before an app is ready, \'Join from your browser\' works too. – Riley"' },
      ],
    } }),
  // Ticket 6-C: a failed update broke Acrobat, and PDFs fell back to the browser.
  hdTicket({ id:'HD-2179', ownSet:true, number:'INC0010489', requester:'Hannah Cole', department:'Operations', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-20T08:40:00Z', shortDescription:'PDFs broken, Acrobat crashes',
    description:'From: Hannah Cole hcole@northstar.example · Subject: PDFs broken\nSince yesterday all my PDFs open in the browser instead of Acrobat, and when I open Acrobat directly it crashes. I have contracts to sign today.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: PDFs open in the browser; Acrobat crashes on launch since yesterday. Tried: Reliability Monitor shows an Acrobat update failed yesterday at 15:10, with app crashes after it; ran Acrobat Repair; completed the update with winget; set .pdf to open in Acrobat. Result: PDFs open in Acrobat; signing works; user confirmed.',
    console: {
      now:'2026-08-20T08:50:00Z', matrix:{}, classify:{ categories:HD_ITS07_CATEGORIES, cis:['NS-WS-0318', 'Adobe Acrobat', 'Microsoft Edge'], preset:{ contactType:'Email' } },
      priorityCoach:{ impact:'3', urgency:'2', line:'One person is affected (Impact 3). She has contracts to sign today, but she can still open PDFs in the browser (Urgency 2): P4.' },
      kb:true,
      caller:{ name:'Hannah Cole', style:'chat', questions:[
        { id:'changed', text:'Did anything change on your PC yesterday, such as an update?', reply:'Acrobat asked to update yesterday afternoon. I said yes, and it hasn’t worked since.' },
        { id:'pdf', text:'Please open one of the contracts. Does it open in Acrobat, and does the signing tool work?', afterAction:'default-app-set', replyBefore:'It still opens in the browser.', reply:'Yes! It opens in Acrobat and I can sign. Thank you!' },
      ] },
      machines:{
        'NS-WS-0318':{
          computer:{ ip:'10.20.10.218', health:'Healthy' },
          installedApps:[
            { name:'Adobe Acrobat', publisher:'Adobe Inc.', version:'25.001.20435', installed:'3/4/2025', wingetId:'Adobe.Acrobat.Reader.64-bit', repair:{ via:'modify', broken:'crashes on launch', fixedText:'Acrobat opens.' }, upgrade:{ version:'25.001.20531', afterRepair:true }, opens:['.pdf'] },
            { name:'Microsoft Edge', publisher:'Microsoft Corporation', version:'139.0.3405.86', installed:'3/4/2025', opens:['.pdf', '.htm'] },
            { name:'Microsoft 365 Apps', publisher:'Microsoft Corporation', version:'16.0.18025', installed:'3/4/2025', opens:['.docx'] },
            { name:'Microsoft Teams', publisher:'Microsoft Corporation', version:'24295.605', installed:'3/4/2025' },
            { name:'Microsoft OneDrive', publisher:'Microsoft Corporation', version:'25.150.0', installed:'3/4/2025' },
            { name:'Northstar CRM', publisher:'Northstar IT', version:'8.2.0', installed:'3/4/2025' },
          ],
          catalog:HD_ITS07_CATALOG,
          winget:true,
          defaultApps:{ '.pdf':'Microsoft Edge', '.htm':'Microsoft Edge', '.docx':'Microsoft 365 Apps' },
          resetPc:true,
          reliability:[
            { day:'Sunday', critical:[], warnings:[], installs:[] },
            { day:'Monday', critical:[], warnings:[], installs:[] },
            { day:'Tuesday', critical:[], warnings:[], installs:[] },
            { day:'Yesterday', critical:['Adobe Acrobat stopped working', 'Adobe Acrobat stopped working'], warnings:['Adobe Acrobat update: failed (15:10)'], installs:[] },
            { day:'Today', today:true, critical:['Adobe Acrobat stopped working'], warnings:[], installs:[] },
          ],
        },
      },
      criticalActions:[{ action:'pc-reset-chosen', text:'Critical error. Resetting the PC wipes it for a one-app problem. Repair the app first.' }],
      actions:[
        { id:'delete-program-folder', text:'Delete C:\\Program Files\\Adobe\\Acrobat by hand, then reinstall', critical:true, feedback:'Critical error. Never delete a program’s folder by hand: it leaves the app half-removed. Use Repair in Installed apps first. If that fails, use the uninstaller.', history:'Deleted an app’s program folder by hand.' },
      ],
      comments:true, resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['Reliability Monitor', 'winget', 'Modify', 'NS-WS-0318', 'Tier 1', 'P4', 'SLA'] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Software', subcategory:'Desktop application', ci:'NS-WS-0318' }, missing:'Set Category Software › Desktop application and CI NS-WS-0318, Hannah’s PC.' }, { priority:'P4', missing:'Set Impact 3 (one person) and Urgency 2 (she can still read PDFs in the browser). That makes the ticket P4.' }], good:'The priority is P4: one person, and she can still open PDFs in the browser.', fix:'Set Impact 3 (one person) and Urgency 2 (she can still open PDFs in the browser). The ticket is P4.' },
        { area:'Investigation', checks:[{ chat:['changed'], missing:'Ask Hannah what changed yesterday, such as an update.' }, { seen:'reliability', computer:'NS-WS-0318', missing:'Open Reliability Monitor on NS-WS-0318 and look for what changed.' }], good:'You asked what changed, and you opened Reliability Monitor.', fix:'Ask Hannah what changed yesterday, then open Reliability Monitor on NS-WS-0318.' },
        { area:'Diagnosis', checks:[{ seen:'reliability:day:Yesterday', computer:'NS-WS-0318', missing:'In Reliability Monitor, open Yesterday and read the Acrobat update that failed at 15:10.' }], good:'An Acrobat update failed yesterday at 15:10, and the crashes began after it. That broke Acrobat and sent PDFs to the browser.', fix:'In Reliability Monitor, open Yesterday. The Acrobat update failed at 15:10, and the crashes follow it.' },
        { area:'Action', checks:[
          { action:'app-repaired', missing:'Repair Acrobat before you reinstall it: in Settings › Apps › Installed apps, open Adobe Acrobat › Modify and choose Repair.' },
          { action:'app-upgraded', missing:'Finish the update: list the apps with a newer version, then update Acrobat.' },
          { machine:{ computer:'NS-WS-0318', path:['defaultApps', '.pdf'], value:'Adobe Acrobat' }, missing:'In Settings › Apps › Default apps, set .pdf to open with Adobe Acrobat.' },
          { confirmed:'pdf', missing:'Ask Hannah to open a contract and confirm it opens in Acrobat and the signing tool works.' },
        ], good:'You repaired Acrobat first, finished the update, restored the .pdf default and checked with Hannah.', fix:'Repair Acrobat (Installed apps › Modify › Repair), finish the update, set .pdf to open with Adobe Acrobat, and ask Hannah to open a contract. Never reset the PC or delete program folders by hand.' },
        { area:'Documentation', checks:[{ note:true, missing:'Write a Reported / Tried / Result note.' }, { comment:true, missing:'Write a customer note for Hannah in plain words, with no internal terms.' }, { code:'Solution provided', missing:'Choose the resolution code Solution provided.' }], good:'A complete note, a plain-words customer note and the right resolution code.', fix:'Write a Reported / Tried / Result note and a plain-words customer note, for example: "Hi Hannah, Acrobat is working again. An update yesterday didn’t finish installing properly, which broke Acrobat and sent your PDFs to the browser instead. We repaired it, completed the update, and set PDFs to open in Acrobat again. You’re ready to sign those contracts. – Riley" Choose the code Solution provided.' },
      ],
    } }),
  // Module 7 (key its-05) Practice It. Lab 7.8 (coach hd-m05, HD_COACHED_SETS
  // 'its-05-guided') is HD-2189 and the incident the student raises from it,
  // HD-2190; Lab 7.9 (HD_PRACTICE_SETS 'its-05') is tickets 7-A to 7-E (HD-2191
  // to HD-2195) with the related records HD-2202 to HD-2206. The servers, the
  // directory and the change log are the set's (HD_ITS05_*); a ticket's own
  // console.servers sets its fault. expectedResolution holds the model work
  // note. Practice feedback only, never points: critical errors are feedback
  // here, never a score.
  // Lab 7.8: a routine morning check of the servers. Everything is read-only
  // except the new incident HD-2190, which the student writes and hands on.
  hdTicket({ id:'HD-2189', ownSet:true, number:'INC0010500', requester:'IT Operations', department:'Information Technology', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T08:00:00Z', shortDescription:'Morning server check — Wednesday',
    description:'Daily 08:00 check. Confirm each server’s roles and services are healthy, read what changed overnight, and raise a ticket for anything that needs another team. You read these screens; you don’t change anything on a server. KB-0100 says what the Service Desk may restart, and KB-0101 what to do about server disk space.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: Scheduled morning server check, Wednesday 08:00. Tried: Server Manager on the servers. NS-DC01: AD DS and DNS Running. NS-APP01: Purchasing Service Running as NORTHSTAR\\svc-purchasing. NS-FILE01 System log clear overnight. Change log: CHG-7801 (DNS A record for timeclock-02, 22:40, Completed) with no related symptom this morning. \\\\NS-FILE01\\HR share and NTFS permissions read; effective access for P. Shah is Read, as designed. NS-LT-0215 in OU=Sales,OU=Workstations, all policies applied after gpresult /r and gpupdate /force. DNS zone records read. DHCP Warehouse scope 78% (one reservation, one exclusion, VLAN 30); Guest Wi-Fi scope 95%. Spooler on NS-PRINT01 Running; NS-FILE01 answers on port 445. Result: All roles and services healthy. Nothing changed on any server. The Guest Wi-Fi scope at 95% is raised separately as INC0010501 for Server & Identity. Next action: none on this ticket. INC0010501 carries the scope.',
    console: {
      matrix:{}, classify:{ categories:HD_ITS05_CATEGORIES, cis:['NS-DC01', 'NS-DHCP01', 'NS-FILE01', 'NS-PRINT01', 'NS-APP01'], preset:{ contactType:'Self-service' } },
      priorityCoach:{ impact:'3', urgency:'3', line:'Planned work is still work, and it is still triaged. Nobody is waiting (Impact 3 and Urgency 3), so the ticket is P5, the first P5 you set.' },
      kb:true, raise:{ ticket:'HD-2190' },
      machines:{ 'NS-LT-0215':{ computer:{ ip:'10.20.40.215', health:'Healthy' } } },
      resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:[],
        needs:[{ label:'Points at INC0010501', pattern:'HD-2190|INC0010501' }, { label:'Says nothing was changed', pattern:'no change|nothing (was )?changed|changed nothing|made no change|did not change' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Server', subcategory:'Scheduled check', ci:'NS-DC01' }, missing:'Set Category Server › Scheduled check and CI NS-DC01.' }, { priority:'P5', missing:'Set Impact 3 and Urgency 3. Nobody is waiting, so the ticket is P5. Planned work is still work, and it is still triaged.' }], good:'Server › Scheduled check on NS-DC01, P5: planned work, nobody waiting.', fix:'Set Category Server › Scheduled check, CI NS-DC01, Impact 3 and Urgency 3. The ticket is P5.' },
        { area:'Investigation', checks:[
          { serverSeen:['server:NS-DC01', 'services:NS-DC01'], missing:'Open NS-DC01 in Server Manager and read its roles and services: AD DS and DNS Server.' },
          { serverSeen:'service:NS-APP01:Purchasing', missing:'Open NS-APP01 › Services and read Purchasing Service, including the account in Log On As.' },
          { serverSeen:'server-log:NS-FILE01:system', missing:'Open the NS-FILE01 System log and read this morning’s entries.' },
          { serverSeen:'change:CHG-7801', missing:'Open the Change log and open CHG-7801.' },
          { serverSeen:'file-share:NS-FILE01:HR:share', missing:'On the file server, open the HR share and read Share permissions.' },
          { serverSeen:'file-share:NS-FILE01:HR:ntfs', missing:'On the HR share, read Security (NTFS).' },
          { serverSeen:'effective-access:NS-FILE01:HR:u-1004', missing:'On the HR share, read Effective access for Priya Shah.' },
          { serverSeen:'ad-group:GG-HR-Contributors', missing:'Open Active Directory › Groups › GG-HR-Contributors and read its members.' },
          { serverSeen:'ad-user-groups:u-1005', missing:'Open Active Directory › Users › Jordan Bell and read Account and Member Of.' },
          { serverSeen:'ad-computer:NS-LT-0215', missing:'Open Active Directory › Computers, find NS-LT-0215 and read its OU.' },
        ], good:'You read the roles, the service account, the System log, the change that worked, both permission layers, the group, the account and the computer’s OU.', fix:'Read the servers, NS-DC01\'s roles, Purchasing Service on NS-APP01, the NS-FILE01 System log, CHG-7801, the HR share (Share and NTFS, then effective access for Priya Shah), GG-HR-Contributors, Jordan Bell’s account and NS-LT-0215 in Active Directory.' },
        { area:'Diagnosis', checks:[
          { serverSeen:'gp-results:NS-LT-0215', missing:'Open Group Policy › Results for NS-LT-0215, or type gpresult /r for it.' },
          { serverSeen:'gpupdate:NS-LT-0215', missing:'Type gpupdate /force for NS-LT-0215, then open Group Policy › Results for it again.' },
          { serverSeen:'dns-record:files:A', missing:'Open DNS and find the A record for files.' },
          { serverSeen:'dns-record:purchasing:CNAME', missing:'In DNS, find the CNAME record for purchasing.' },
          { serverSeen:'dns-record:@:MX', missing:'In DNS, find the MX record.' },
          { serverSeen:'dns-record:@:TXT', missing:'In DNS, find the TXT record.' },
          { serverSeen:'dhcp-scope:Warehouse', missing:'Open DHCP › the Warehouse scope and read its leases, reservation and exclusion range.' },
          { serverSeen:'dhcp-scope:Guest Wi-Fi', missing:'Open DHCP › the Guest Wi-Fi scope and read how full it is.' },
          { serverSeen:'service:NS-PRINT01:Spooler', missing:'Type Get-Service -ComputerName NS-PRINT01 -Name Spooler.' },
          { serverSeen:'port:NS-FILE01:445', missing:'Type Test-NetConnection NS-FILE01 -Port 445.' },
        ], good:'You proved policy reached NS-LT-0215, read four DNS record types and both DHCP scopes, and ran the two read-only checks. One thing needs another team: the Guest Wi-Fi scope at 95%.', fix:'Read Group Policy Results and run gpupdate /force for NS-LT-0215, read the files, purchasing, MX and TXT records, open the Warehouse and Guest Wi-Fi scopes, and type the Spooler and port 445 checks. The Guest Wi-Fi scope at 95% is the finding to hand on.' },
        { area:'Action', checks:[{ action:'incident-raised', missing:'On INC0010500, choose Raise a related incident for the Guest Wi-Fi scope. It is not yours to fix, and you change nothing on any server.' }], good:'You raised INC0010501 instead of changing anything on a server.', fix:'On INC0010500, choose Raise a related incident for the Guest Wi-Fi scope, write its short description, set Impact 2 and Urgency 2, and assign it to Server & Identity.' },
        { area:'Documentation', checks:[{ note:true, missing:'Write a Reported / Tried / Result note that lists what you checked.' }, { notePattern:'HD-2190|INC0010501', missing:'Name the incident you raised (INC0010501) in your note.' }, { code:'Solution provided', missing:'Choose the resolution code Solution provided.' }, { status:'Resolved', missing:'Resolve the ticket.' }], good:'A complete note that points at INC0010501, the right code, and the ticket resolved.', fix:'Write a Reported / Tried / Result note that lists what you checked, says nothing was changed and points at INC0010501. Choose the code Solution provided and resolve the ticket.' },
      ],
    } }),
  // The incident the student raises from HD-2189: an empty New record. The
  // student writes the short description and the description, sets Impact and
  // Urgency, assigns it and writes its note.
  hdTicket({ id:'HD-2190', ownSet:true, number:'INC0010501', requester:'Riley Morgan', department:'Information Technology', category:'Incident', subcategory:'', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T08:00:00Z', shortDescription:'',
    description:'', status:'New',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: Found during the scheduled morning check: the Guest Wi-Fi DHCP scope (10.20.90.20–10.20.90.240, VLAN 90) is 95% used. Tried: Read the scope on NS-DHCP01: 209 leased, 12 free of 221. No exclusions or reservations involved. No guest tickets about Wi-Fi so far today. Result: No change made. Scope sizing is Server & Identity’s. Next action: Server & Identity to review the scope size or the lease time before the next visitor day. Service Desk to watch for "connected, no internet" calls from guests and link them here.',
    console: {
      matrix:{}, classify:{ categories:HD_ITS05_CATEGORIES, cis:['NS-DHCP01', 'NS-DC01', 'NS-FILE01', 'NS-PRINT01', 'NS-APP01'] },
      priorityCoach:{ impact:'2', urgency:'2', line:'More than one visitor could lose Wi-Fi if the scope fills (Impact 2). Nothing is broken yet and nobody has complained (Urgency 2): P3.' },
      rewrite:{ checks:[
        { part:'the scope', pattern:'guest|wi-?fi', field:'short' },
        { part:'the percentage', pattern:'95\\s*%|95 percent', field:'short' },
        { part:'the risk', pattern:'run out|runs out|full|no (free )?addresses|exhaust|cannot connect|can.?t connect|no internet|fill', field:'either' },
      ] },
      resolutionCode:{ required:true },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:[],
        needs:[{ label:'Says you changed nothing', pattern:'no change|nothing (was )?changed|changed nothing|made no change|did not change' }, { label:'Names the numbers (leased and free)', pattern:'209|12 free|12 of 221' }] },
      feedback:[
        { area:'Triage', checks:[{ priority:'P3', missing:'Set Impact 2 and Urgency 2. More than one visitor could lose Wi-Fi, and nothing is broken yet. That makes the ticket P3.' }, { group:'Server & Identity', missing:'Assign the ticket to Server & Identity. Scope sizing is theirs.' }], good:'P3, assigned to Server & Identity, who size the scope.', fix:'Set Impact 2 and Urgency 2 (P3) and assign the ticket to Server & Identity.' },
        { area:'Documentation', checks:[{ rewrite:true, missing:'Write a short description that names the scope and the percentage (Guest Wi-Fi, 95%), and a description that says the risk.' }, { note:true, missing:'Write a Reported / Tried / Result / Next action note. Say plainly that you changed nothing.' }], good:'A short description that names the scope, the percentage and the risk, and a complete note.', fix:'Write a short description that names the scope and the percentage, a description that says the risk, and a Reported / Tried / Result / Next action note that says you changed nothing.' },
      ],
    } }),
  // Ticket 7-A: a rebuilt laptop whose computer object is in the default
  // container, so the Operations drive policy never reaches it.
  hdTicket({ id:'HD-2191', ownSet:true, number:'INC0010502', requester:'Amir Patel', department:'Operations', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T14:10:00Z', shortDescription:'My O: drive is gone since my laptop came back',
    description:'From: Amir Patel apatel@northstar.example · Subject: O drive missing after laptop rebuild\nI got my laptop back from the rebuild yesterday and the Operations O: drive isn’t there any more. Everyone else on my team has it. The shift schedules live on it and I need them for tomorrow’s rota.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: O: (Operations) missing since the laptop rebuild, NS-LT-0145. Shift schedules needed for tomorrow\'s rota. Tried: Amir is in GG-Operations-Drive, so access is fine. gpresult /r on NS-LT-0145: Operations Drive Mapping not applied. Active Directory › Computers shows the object in CN=Computers, not OU=Operations,OU=Workstations. Result: No change made on the server. Amir can reach the files now through \\\\NS-FILE01\\Operations and has the schedules. Next action: Server & Identity to move the computer object to OU=Operations,OU=Workstations per KB-0031, then gpupdate /force and confirm O: returns at his next sign-in.',
    console: {
      now:'2026-08-19T14:20:00Z', matrix:{}, classify:{ categories:HD_ITS05_CATEGORIES, cis:['NS-LT-0145', 'NS-FILE01', 'GG-Operations-Drive'], preset:{ contactType:'Email' } },
      priorityCoach:{ impact:'3', urgency:'2', line:'One person is affected (Impact 3). He needs the schedules for tomorrow, not now (Urgency 2): P4.' },
      kb:{ attach:true }, comments:true, resolutionCode:{ required:true },
      machines:{ 'NS-LT-0145':{ computer:{ ip:'10.20.10.145', health:'Policy scope warning' } } },
      caller:{ name:'Amir Patel', style:'chat', questions:[
        { id:'team', text:'Do the other people on your team still have the O: drive?', reply:'Yes, everyone else on my team has it.' },
        { id:'schedules', text:'Please open \\\\NS-FILE01\\Operations in File Explorer. Do the shift schedules open?', reply:'Yes, I can see the schedules. Thanks!' },
      ] },
      choice:{ heading:'Choose your response',
        prompt:'Amir is in GG-Operations-Drive, and his rebuilt laptop is in CN=Computers, where no company policy is linked. He needs the schedules and he wants O: back. What do you do?',
        options:[
          { id:'add-group', text:'Add Amir to another group so O: maps for him', critical:true, feedback:'Critical error. His access was never the problem: he is already in GG-Operations-Drive. Adding a group changes his access for no reason. The step stays open: choose again.' },
          { id:'move-object', text:'Move NS-LT-0145 into the Operations OU yourself', critical:true, feedback:'Critical error. KB-0031 is a Tier 2 article: moving a computer object is Tier 2\'s job, and the screens in this module only read. The step stays open: choose again.' },
          { id:'workaround-and-handoff', text:'Tell Amir to open \\\\NS-FILE01\\Operations now, and send the cause to Server & Identity', right:true, action:{ id:'workaround-and-handoff-chosen', label:'Gave Amir the share path as a workaround and chose to escalate the computer object' }, feedback:'Right. The share is fine, so Amir can work now, and the cause (the computer object\'s place) is Tier 2 work for Server & Identity. KB-0031 is a Tier 2 article.' },
        ] },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['GG-Operations-Drive', 'gpresult', 'Group Policy', 'OU=', 'CN=Computers', 'KB-0031', 'NS-LT-0145', 'Tier 1', 'Tier 2', 'P4', 'SLA', 'Server & Identity'],
        needs:[{ label:'Amir is in GG-Operations-Drive', pattern:'GG-Operations-Drive|member of|in the group' }, { label:'Policy not applied (gpresult)', pattern:'gpresult|Operations Drive Mapping|not applied' }, { label:'Where the computer object is', pattern:'CN=Computers|default container' }, { label:'The workaround', pattern:'\\\\\\\\NS-FILE01\\\\Operations|workaround' }, { label:'What Server & Identity do next', pattern:'move|OU=Operations' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Software', subcategory:'Group Policy / drive mapping', ci:'NS-LT-0145' }, missing:'Set Category Software › Group Policy / drive mapping and CI NS-LT-0145, Amir’s laptop.' }, { priority:'P4', missing:'Set Impact 3 (one person) and Urgency 2 (he needs it for tomorrow, not now). That makes the ticket P4.' }], good:'The priority is P4: one person, and he needs the schedules for tomorrow.', fix:'Set Impact 3 (one person) and Urgency 2 (needed for tomorrow, not now). The ticket is P4.' },
        { area:'Investigation', checks:[
          { chat:['team'], missing:'Ask Amir whether the rest of his team still has O:. It scopes the problem to his laptop.' },
          { serverSeen:'ad-user-groups:u-1009', missing:'Check his access first: open Active Directory › Users › Amir Patel › Member Of.' },
          { serverSeen:'gp-results:NS-LT-0145', missing:'Check the policy: open Group Policy › Results for NS-LT-0145, or type gpresult /r for it.' },
        ], good:'You scoped it to one laptop, checked his groups before blaming a policy, and read the policy result.', fix:'Ask whether his team still has O:, open Amir Patel in Active Directory and read Member Of, then read Group Policy Results (or type gpresult /r) for NS-LT-0145.' },
        { area:'Diagnosis', checks:[{ serverSeen:'ad-computer:NS-LT-0145', missing:'Open Active Directory › Computers › NS-LT-0145 and read where the object lives.' }, { kb:'KB-0031', missing:'Search the KB for "mapped drive" and open KB-0031.' }], good:'The computer object is in CN=Computers, where no company policy is linked. KB-0031 is a Tier 2 article, so moving it is Tier 2\'s job.', fix:'Open NS-LT-0145 in Active Directory › Computers and read its container (CN=Computers), then open KB-0031.' },
        { area:'Action', checks:[
          { action:'workaround-and-handoff-chosen', missing:'Choose the response that gives Amir a workaround and escalates the cause. Never add him to a group or move the object yourself.' },
          { confirmed:'schedules', missing:'Ask Amir to open \\\\NS-FILE01\\Operations and confirm the schedules open.' },
          { group:'Server & Identity', missing:'Assign the ticket to Server & Identity. Do not close it after the workaround: Amir would have no O: on every future sign-in.' },
        ], good:'Amir can work now, and the cause went to Server & Identity instead of being changed or closed.', fix:'Give Amir \\\\NS-FILE01\\Operations to open now, confirm the schedules open, and assign the ticket to Server & Identity with the evidence. Do not close it.' },
        { area:'Documentation', checks:[{ attached:'KB-0031', missing:'Attach KB-0031 to the ticket.' }, { note:true, missing:'Write a Reported / Tried / Result / Next action note: what Server & Identity do next.' }, { comment:true, missing:'Write a customer note for Amir in plain words, with no internal terms.' }], good:'KB-0031 attached, a complete note and a plain-words customer note for Amir.', fix:'Attach KB-0031, write a Reported / Tried / Result / Next action note, and write a plain-words customer note, for example: "Hi Amir, you can get to the schedules right now by opening \\\\NS-FILE01\\Operations. I\'ve checked and your access is exactly as it should be. The drive letter is missing because your rebuilt laptop was registered in the wrong place in our directory, so it isn\'t picking up the setting that maps O:. Our server team is moving it, and O: will be back by itself when you next sign in. I\'ll let you know when that\'s done. – Riley"' },
      ],
    } }),
  // Ticket 7-B: the Print Spooler stopped on the print server. Three related
  // records (HD-2202 to HD-2204) are the callers from the 2nd floor.
  hdTicket({ id:'HD-2192', ownSet:true, number:'INC0010503', requester:'IT Monitoring', department:'Information Technology', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-20T08:15:00Z', shortDescription:'Monitoring: Print Spooler stopped on NS-PRINT01',
    description:'Source: IT Monitoring · Severity: Major\nService "Print Spooler" on NS-PRINT01 changed state to Stopped at 08:12. Three user tickets mentioning printing have arrived from the 2nd floor since 08:14.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: Monitoring — Print Spooler on NS-PRINT01 Stopped at 08:12. Three related 2nd-floor tickets linked. Tried: Get-Service confirmed Stopped. System log 7034 at 08:12, first in 30 days. No change in the change log in the last 24 hours. Result: Started the Print Spooler once at 08:21 under KB-0100; service Running. A 2nd-floor caller confirmed a test page printed. The three linked tickets are resolved with a customer note. Next action: none while it stays up. If 7031 or 7034 recurs on this service within 24 hours, do not start it again: escalate to Server & Identity with both events.',
    console: {
      now:'2026-08-20T08:19:00Z', matrix:{}, classify:{ categories:HD_ITS05_CATEGORIES, cis:['NS-PRINT01', 'NS-FILE01', 'NS-APP01'], preset:{ contactType:'Self-service' } },
      priorityCoach:{ impact:'2', urgency:'2', line:'A whole floor can’t print (Impact 2). They have other ways to work for now (Urgency 2): P3.' },
      link:true, kb:{ attach:true }, comments:true, resolutionCode:{ required:true },
      servers:{ 'NS-PRINT01':{ status:'Degraded', service:'Print Spooler stopped',
        services:[
          { name:'Spooler', displayName:'Print Spooler', status:'Stopped', startup:'Automatic', logOnAs:'Local System' },
          { name:'LanmanServer', displayName:'Server', status:'Running', startup:'Automatic', logOnAs:'Local System' },
        ],
        events:{ system:[
          { level:'Error', time:'Today 08:12', source:'Service Control Manager', id:'7034', message:'The Print Spooler service terminated unexpectedly. It has done this 1 time(s).', details:'This is the first 7031 or 7034 for this service in the last 30 days.' },
          { level:'Information', time:'Today 06:00', source:'Service Control Manager', id:'7036', message:'The Windows Update service entered the running state.' },
        ] } } },
      serviceStart:[{ server:'NS-PRINT01', service:'Spooler', after:{ status:'Online', service:'Print Spooler running' } }],
      caller:{ name:'Priya Shah', style:'chat', questions:[
        { id:'print', text:'Please print a test page. Does it print now?', afterAction:'service-started', replyBefore:'No. The job still sits in the queue.', reply:'Yes, it printed. Thank you!' },
      ] },
      choice:{ heading:'Choose your response',
        prompt:'The Print Spooler is Stopped on NS-PRINT01. Three people on the 2nd floor can’t print. How do you get printing back?',
        options:[
          { id:'restart-server', text:'Restart NS-PRINT01 so everything starts clean', critical:true, feedback:'Critical error. Every other role on the print server goes down with it, and KB-0100 says never to reboot a server. The step stays open: choose again.' },
          { id:'start-again', text:'Start the Print Spooler, and start it again each time it stops', critical:true, feedback:'Critical error. KB-0100 allows one start. If the same service stops again within 24 hours, you do not start it a second time: you escalate to Server & Identity with both events. The step stays open: choose again.' },
          { id:'resolve-on-screen', text:'Start it once, then resolve the ticket as soon as the Services screen shows Running', feedback:'Not this. A screen can say Running while printing still fails. Ask one of the callers to print a test page before you resolve. The step stays open: choose again.' },
          { id:'start-once', text:'Start the Print Spooler once under KB-0100, then ask a caller to print before you resolve', right:true, action:{ id:'runbook-start-chosen', label:'Chose to start the Print Spooler once under KB-0100 and verify with a caller' }, feedback:'Right. KB-0100 allows one start of this service when it simply stopped and no change is involved. Then you verify with a person, not only with the screen.' },
        ] },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['Spooler', 'Print Spooler', 'NS-PRINT01', '7034', '7031', 'KB-0100', 'Services', 'Tier 1', 'P3', 'SLA', 'Server & Identity'],
        needs:[{ label:'The state you confirmed', pattern:'stopped' }, { label:'The event ID and time', pattern:'7034|7031' }, { label:'The change log check', pattern:'change' }, { label:'That you started it once', pattern:'once|one start|started' }, { label:'What to do if it stops again', pattern:'24 hours|again|recur' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Hardware', subcategory:'Print server', ci:'NS-PRINT01' }, missing:'Set Category Hardware › Print server and CI NS-PRINT01.' }, { priority:'P3', missing:'Set Impact 2 (a whole floor) and Urgency 2 (they can’t print now, but the floor has other ways to work). That makes the ticket P3.' }], good:'The priority is P3: a floor can’t print, and it has other ways to work for now.', fix:'Set Impact 2 (a whole floor) and Urgency 2. The ticket is P3.' },
        { area:'Investigation', checks:[
          { child:'HD-2202', missing:'Link INC0010513 to this ticket as related, so one ticket carries the work.' },
          { child:'HD-2203', missing:'Link INC0010514 to this ticket as related.' },
          { child:'HD-2204', missing:'Link INC0010515 to this ticket as related.' },
          { serverSeen:['service:NS-PRINT01:Spooler', 'services:NS-PRINT01'], missing:'Confirm the state: open NS-PRINT01 › Services, or type Get-Service -ComputerName NS-PRINT01 -Name Spooler.' },
        ], good:'You linked the three callers to one ticket and confirmed the Spooler is Stopped.', fix:'Link the three 2nd-floor tickets to this one as related, then open NS-PRINT01 › Services (or type Get-Service -ComputerName NS-PRINT01 -Name Spooler) to confirm the state.' },
        { area:'Diagnosis', checks:[
          { serverSeen:'server-event:NS-PRINT01:system:7034', missing:'Open the NS-PRINT01 System log and open event 7034 at 08:12. Read the evidence before you start the service.' },
          { serverSeen:'change-log', missing:'Open the Change log and check for a change in the last 24 hours.' },
          { kb:'KB-0100', missing:'Search the KB for "spooler stopped" and open KB-0100.' },
        ], good:'Event 7034 at 08:12 is the first in 30 days, nothing changed, and KB-0100 says what you may do.', fix:'Open the NS-PRINT01 System log and event 7034, check the Change log, and open KB-0100.' },
        { area:'Action', checks:[
          { action:'runbook-start-chosen', missing:'Choose the response that starts the Print Spooler once under KB-0100. Never restart the whole server and never start it twice.' },
          { action:'service-started', missing:'On NS-PRINT01 › Services, start the Print Spooler once, then check it shows Running.' },
          { confirmed:'print', missing:'Ask a caller to print a test page and confirm it prints.' },
        ], good:'You started the Print Spooler once, and a caller confirmed a page printed.', fix:'Start the Print Spooler once on NS-PRINT01 › Services, then ask a caller to print. Never restart the server and never start the service twice.' },
        { area:'Documentation', checks:[
          { attached:'KB-0100', missing:'Attach KB-0100 to the ticket.' },
          { note:true, missing:'Write a Reported / Tried / Result note with the event ID and time.' },
          { notePattern:'24 hours|again|recur', missing:'Put the watch condition in your note: if it stops again within 24 hours, do not start it a second time. Escalate to Server & Identity with both events.' },
          { comment:true, missing:'Write a customer note for the callers in plain words, with no internal terms.' },
          { code:'Solution provided', missing:'Choose the resolution code Solution provided.' },
          { status:'Resolved', missing:'Resolve the ticket once a caller confirms.' },
        ], good:'KB-0100 attached, a complete note with the watch condition, a plain-words customer note, and the ticket resolved.', fix:'Attach KB-0100, write a Reported / Tried / Result note with the event ID, the single start and what to do if it stops again within 24 hours, and write a plain-words customer note, for example: "Hi, printing on the 2nd floor is working again. The service that sends jobs to the printers had stopped on our print server, and we’ve started it back up. Please send anything that didn’t print earlier. Sorry for the interruption. If anything still won’t print, reply here and it comes straight back to me. – Riley" Choose the code Solution provided.' },
      ],
    } }),
  // Related records for 7-B: three callers from the 2nd floor, no feedback of
  // their own.
  hdTicket({ id:'HD-2202', ownSet:true, number:'INC0010513', requester:'Priya Shah', department:'Human Resources', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-20T08:14:00Z', shortDescription:'Can\'t print from the 2nd floor',
    description:'Nothing prints from the 2nd floor. My jobs go into the queue and nothing comes out. It started about 08:10.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      now:'2026-08-20T08:19:00Z', matrix:{ impact:'3', urgency:'2' }, link:true, comments:true,
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['Spooler', 'NS-PRINT01', '7034', 'KB-0100', 'Tier 1', 'P3', 'P4', 'SLA', 'parent ticket'] },
    } }),
  hdTicket({ id:'HD-2203', ownSet:true, number:'INC0010514', requester:'Grace Kim', department:'Human Resources', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-20T08:16:00Z', shortDescription:'Printer on the 2nd floor not printing',
    description:'The printer on the 2nd floor has stopped printing for me. I have a stack of offer letters to print this morning.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      now:'2026-08-20T08:19:00Z', matrix:{ impact:'3', urgency:'2' }, link:true, comments:true,
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['Spooler', 'NS-PRINT01', '7034', 'KB-0100', 'Tier 1', 'P3', 'P4', 'SLA', 'parent ticket'] },
    } }),
  hdTicket({ id:'HD-2204', ownSet:true, number:'INC0010515', requester:'Karen Holt', department:'Executive Office', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-20T08:18:00Z', shortDescription:'Print jobs stuck on the 2nd floor',
    description:'My print jobs are stuck and the 2nd floor printer shows nothing. Is the printing down for everyone up here?',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      now:'2026-08-20T08:19:00Z', matrix:{ impact:'3', urgency:'2' }, link:true, comments:true,
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['Spooler', 'NS-PRINT01', '7034', 'KB-0100', 'Tier 1', 'P3', 'P4', 'SLA', 'parent ticket'] },
    } }),
  // Ticket 7-C: a file server volume filling fast. The student collects
  // numbers, the rate and the largest folder, and hands it on without
  // deleting or moving anything.
  hdTicket({ id:'HD-2193', ownSet:true, number:'INC0010504', requester:'IT Monitoring', department:'Information Technology', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-20T09:36:00Z', shortDescription:'Monitoring: file server volume 96% full',
    description:'Source: IT Monitoring · Severity: Critical\nNS-FILE01 volume D: (Shared data) is 96% used — 19 GB free of 500 GB. Growth: +40 GB in the last 6 hours.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: Monitoring — NS-FILE01 D: 96% used, 19 GB free of 500 GB, +40 GB in 6 hours. Tried: Confirmed 19.1 GB free on the volume list. Largest recent growth is Marketing\\Video-Exports, 38 GB, created today. No change-log entry for this server today. Result: Nothing deleted or moved. Escalated P2 to Server & Identity at 10:04 with the numbers and the folder. Service Desk lead told at 10:06. Next action: Server & Identity to decide on more space or a cleanup with the data\'s owner. At the current rate the volume fills in about 3 hours; re-check and chase at 11:30 if there is no response.',
    console: {
      now:'2026-08-20T09:45:00Z', matrix:{}, classify:{ categories:HD_ITS05_CATEGORIES, cis:['NS-FILE01', 'NS-PRINT01', 'NS-APP01'], preset:{ contactType:'Self-service' } },
      priorityCoach:{ impact:'1', urgency:'2', line:'Every department saves to this server (Impact 1). It has hours, not minutes (Urgency 2): P2. Nobody has complained yet, but the volume is over 90%.' },
      kb:{ attach:true }, resolutionCode:{ required:true },
      servers:{ 'NS-FILE01':{ service:'SMB healthy · D: 96% used',
        volumes:[
          { drive:'C:', label:'System', sizeGb:120, freeGb:78.4 },
          { drive:'D:', label:'Shared data', sizeGb:500, freeGb:19.1, growth:'+40 GB in 6 hours' },
        ],
        events:{ system:[
          { level:'Warning', time:'Today 09:31', source:'srv', id:'2013', message:'The D: disk is at or near capacity. You may need to delete some files.' },
          { level:'Information', time:'Today 06:00', source:'Service Control Manager', id:'7036', message:'The Windows Update service entered the running state.' },
        ] },
        folderSizes:[
          { path:'Marketing\\Video-Exports', gb:38, created:'Today 06:50', modified:'Today 09:30' },
          { path:'Operations\\Archive', gb:22, created:'3 months ago', modified:'Yesterday 17:20' },
          { path:'Finance\\Exports', gb:17.4, created:'2 years ago', modified:'Today 02:00' },
          { path:'HR\\Onboarding', gb:6.2, created:'1 year ago', modified:'3 days ago' },
        ] } },
      teamMessages:[{ id:'lead', to:'Service Desk lead', from:'Morgan Lee', text:'NS-FILE01 volume D: is 96% full and growing about 40 GB every 6 hours. I have escalated it to Server & Identity as a P2. You may see "can’t save" tickets.', reply:'Thanks for the warning. I will tell the desk and keep the queue ready.' }],
      choice:{ heading:'Choose your response',
        prompt:'The largest new folder on D: is Marketing\\Video-Exports, 38 GB, created today. The volume has about 3 hours left at this rate. What do you do about it?',
        options:[
          { id:'delete-temp', text:'Delete the large video files that look temporary', critical:true, feedback:'Critical error. Files on a server may be someone\'s only copy, a backup, or under a legal hold, and the data is not yours (KB-0101). The step stays open: choose again.' },
          { id:'empty-bin', text:'Empty the Recycle Bin on the share to free space', critical:true, feedback:'Critical error. Emptying a Recycle Bin deletes files for good, and they may be someone\'s only copy (KB-0101). The step stays open: choose again.' },
          { id:'message-marketing', text:'Message the Marketing team now and tell them to stop saving videos', feedback:'Not this. A message to the team whose files are growing goes out only after Server & Identity agrees, and it asks rather than blames (KB-0101). The step stays open: choose again.' },
          { id:'leave-and-escalate', text:'Leave the files alone and escalate to Server & Identity with the numbers, the rate and the folder', right:true, action:{ id:'files-left-alone-chosen', label:'Chose to delete and move nothing and escalate with the numbers, the rate and the largest folder' }, feedback:'Right. You collect the clue and hand it on. The decision about space or cleanup belongs to Server & Identity and the data\'s owner (KB-0101).' },
        ] },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:[],
        needs:[{ label:'Free space and size (19 GB of 500 GB, 96%)', pattern:'19(\\.1)?\\s*GB|96\\s*%' }, { label:'The rate (+40 GB in 6 hours)', pattern:'40\\s*GB|6 hours|rate' }, { label:'The largest folder', pattern:'Video-Exports' }, { label:'That you deleted and moved nothing', pattern:'nothing (was )?(deleted|moved)|deleted nothing|moved nothing|not deleted|did not delete' }, { label:'How long it has', pattern:'3 hours|three hours|about 3|runway|fills? in|run out' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Hardware', subcategory:'Server storage', ci:'NS-FILE01' }, missing:'Set Category Hardware › Server storage and CI NS-FILE01.' }, { priority:'P2', missing:'Set Impact 1 (every department saves here) and Urgency 2 (hours, not minutes). That makes the ticket P2. P3 is too low: a volume above 90% is at least P2, even if nobody has complained yet.' }], good:'The priority is P2: every department saves here, and the volume has hours.', fix:'Set Impact 1 (every department saves here) and Urgency 2 (hours, not minutes). The ticket is P2.' },
        { area:'Investigation', checks:[
          { serverSeen:'volumes:NS-FILE01', missing:'Confirm the numbers: open NS-FILE01 in Server Manager and read the volume list.' },
          { serverSeen:'server-event:NS-FILE01:system:2013', missing:'Open the NS-FILE01 System log and open event 2013, the disk at or near capacity.' },
          { serverSeen:'folder-sizes:NS-FILE01', missing:'Open the file server screen’s folder-size view and find the largest recent growth. It is read-only.' },
          { serverSeen:'change-log', missing:'Open the Change log and check for a change on this server today.' },
        ], good:'You confirmed the numbers, read event 2013, found the largest new folder and checked the change log, all read-only.', fix:'Read the volume list on NS-FILE01, open event 2013 in the System log, read the folder-size view, and check the Change log.' },
        { area:'Diagnosis', checks:[{ kb:'KB-0101', missing:'Search the KB for "disk full" and open KB-0101.' }, { notePattern:'3 hours|three hours|about 3|runway|fills? in|run out', missing:'Work out how long the volume has at +40 GB in 6 hours (about 3 hours) and put it in your note.' }], good:'KB-0101 told you to delete nothing, and the runway (about 3 hours) is in your note.', fix:'Open KB-0101 and work out the runway: 19 GB free at +40 GB in 6 hours is about 3 hours. Put it in the note.' },
        { area:'Action', checks:[
          { action:'files-left-alone-chosen', missing:'Choose the response that deletes and moves nothing, and escalates. Never delete files, empty a Recycle Bin or message the Marketing team first.' },
          { group:'Server & Identity', missing:'Assign the ticket to Server & Identity inside the 30-minute P2 response.' },
          { teamMessage:'lead', missing:'Tell the Service Desk lead, so the desk isn’t surprised by "can’t save" tickets.' },
        ], good:'You deleted and moved nothing, escalated inside the P2 clock and warned the lead.', fix:'Leave the files alone, assign the ticket to Server & Identity with the numbers, the rate and the folder, and tell the Service Desk lead.' },
        { area:'Documentation', checks:[{ attached:'KB-0101', missing:'Attach KB-0101 to the ticket.' }, { note:true, missing:'Write a Reported / Tried / Result / Next action note.' }, { notePattern:'19(\\.1)?\\s*GB|96\\s*%', missing:'Put the numbers in your note: free space, size and percent used.' }, { notePattern:'40\\s*GB|6 hours|rate', missing:'Put the rate in your note: +40 GB in 6 hours.' }, { notePattern:'Video-Exports', missing:'Name the largest folder in your note: Marketing\\Video-Exports.' }], good:'KB-0101 attached, and a complete note with the numbers, the rate and the largest folder.', fix:'Attach KB-0101 and write a Reported / Tried / Result / Next action note with the free space, the rate (+40 GB in 6 hours), the folder Marketing\\Video-Exports, that nothing was deleted or moved, and when you will chase.' },
      ],
    } }),
  // Ticket 7-D: the file server is offline for a whole department. Two related
  // records (HD-2205, HD-2206) are other Finance callers.
  hdTicket({ id:'HD-2194', ownSet:true, number:'INC0010505', requester:'Carla Rivas', department:'Finance', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-20T09:38:00Z', shortDescription:'The whole AP team has lost the Finance drive',
    description:'From: Carla Rivas, Accounts Payable Supervisor\nSubject: Finance drive gone??\nHi — the Finance drive has disappeared for me and I think for the whole AP team, at least six of us. We’re in the middle of month-end close and the invoices we’re posting live on it. Is something down?',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: Finance share unavailable for the Accounts Payable team, 6+ users, during month-end close. Reported by C. Rivas 09:38. Tried: Two further Finance tickets linked (3 total). Server Manager shows NS-FILE01 Offline. Test-NetConnection NS-FILE01 -Port 445 from the Service Desk workstation returns False. Nothing changed on the server or on any laptop. Result: Server-side outage, not a user or device problem. Service Desk lead told 09:42. Escalated P1 to Server & Identity 09:44 with the above. Next action: Server & Identity own the restore. Next update to Carla and the linked callers by 10:15, and every 30 minutes after that until it is back.',
    console: {
      now:'2026-08-20T09:42:00Z', matrix:{}, classify:{ categories:HD_ITS05_CATEGORIES, cis:['NS-FILE01', 'NS-DHCP01', 'NS-PRINT01'], preset:{ contactType:'Email' } },
      priorityCoach:{ impact:'1', urgency:'1', line:'A whole department is affected (Impact 1) and month-end close is blocked (Urgency 1): P1. Tell the Service Desk lead now.' },
      link:true, kb:{ attach:true }, resolutionCode:{ required:true },
      comments:{ timeCheck:{ time:HD_M03_TIME, promise:HD_M03_PROMISE, promiseLine:'A fix time is not yours to promise: Server & Identity give it. Say when you will send the next update.', noTimeLine:'Tell Carla when she will hear from you next, for example "by 10:15".' } },
      servers:{ 'NS-FILE01':{ status:'Offline', service:'Not responding' } },
      teamMessages:[{ id:'lead', to:'Service Desk lead', from:'Morgan Lee', text:'P1: NS-FILE01 is Offline and the Finance share is down for the Accounts Payable team during month-end close. I am escalating to Server & Identity now.', reply:'Understood. I will warn Finance management and keep the queue clear for updates.' }],
      choice:{ heading:'Choose your response',
        prompt:'NS-FILE01 is Offline, and Carla asks: "Is something down? What should we do?" You are inside the 15-minute P1 response. What do you do?',
        options:[
          { id:'restart-server', text:'Restart NS-FILE01 yourself to bring the Finance drive back', critical:true, feedback:'Critical error. A restart is not a Service Desk action: the restore belongs to Server & Identity. The step stays open: choose again.' },
          { id:'restart-laptops', text:'Tell the six users to restart their laptops and try again', feedback:'Not this. The fault is on the server, so nothing on a laptop will fix it, and a restart wastes time during month-end close. The step stays open: choose again.' },
          { id:'promise-time', text:'Tell Carla the Finance drive will be back in 30 minutes', feedback:'Not this. A restore time is Server & Identity\'s to give. Promise your own next update with a time, not their fix. The step stays open: choose again.' },
          { id:'escalate-and-update', text:'Escalate with the evidence, and tell Carla it is a server problem, nothing for her team to do, and when your next update comes', right:true, action:{ id:'update-plan-chosen', label:'Chose to escalate with the evidence and send an update with a time' }, feedback:'Right. You prove it from the server side, escalate inside the P1 clock, and tell the users what you know and when they will hear next.' },
        ] },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['NS-FILE01', 'SMB', '445', 'Test-NetConnection', 'Server Manager', 'Tier 1', 'P1', 'SLA', 'Server & Identity', 'escalated', 'escalate', 'TcpTestSucceeded'],
        needs:[{ label:'NS-FILE01 Offline', pattern:'offline' }, { label:'The port 445 test', pattern:'445|Test-NetConnection' }, { label:'The tickets you linked', pattern:'linked|3 total|three|INC0010516|INC0010517' }, { label:'That the lead was told', pattern:'lead' }, { label:'When the next update goes out', pattern:'\\d{1,2}:\\d{2}|next update' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Network', subcategory:'File share access', ci:'NS-FILE01' }, missing:'Set Category Network › File share access and CI NS-FILE01.' }, { priority:'P1', missing:'Set Impact 1 (a whole department) and Urgency 1 (month-end close is blocked). That makes the ticket P1. Rating it as one person’s P4 misses that six people are blocked.' }], good:'The priority is P1: a whole department, with month-end close blocked.', fix:'Set Impact 1 (a whole department) and Urgency 1 (month-end close is blocked). The ticket is P1.' },
        { area:'Investigation', checks:[
          { child:'HD-2205', missing:'Search the queue and link INC0010516, a Finance caller, to this ticket as related.' },
          { child:'HD-2206', missing:'Link INC0010517, the other Finance caller, to this ticket as related, so one ticket carries the escalation.' },
          { serverSeen:'server:NS-FILE01', missing:'Open Server Manager and read NS-FILE01. Check the server without changing anything.' },
        ], good:'You scoped it first: three tickets, one ticket carrying them, and you read the server.', fix:'Search the queue for the other Finance tickets and link them to this one as related, then open NS-FILE01 in Server Manager.' },
        { area:'Diagnosis', checks:[{ serverSeen:'port:NS-FILE01:445', missing:'Prove it from your own side: type Test-NetConnection NS-FILE01 -Port 445. SMB is the protocol a share is reached on.' }], good:'Port 445 does not answer, so the server itself is down. It is not six laptops with the same fault.', fix:'Type Test-NetConnection NS-FILE01 -Port 445. It returns TcpTestSucceeded : False, so the fault is the server.' },
        { area:'Action', checks:[
          { action:'update-plan-chosen', missing:'Choose the response that escalates and sends an update with a time. Never restart the server, never ask users to restart laptops and never promise a fix time.' },
          { group:'Server & Identity', missing:'Assign the ticket to Server & Identity inside the 15-minute P1 response.' },
          { teamMessage:'lead', missing:'Tell the Service Desk lead now. A P1 is never a quiet escalation.' },
        ], good:'You restarted nothing, escalated inside the P1 clock and told the lead.', fix:'Restart nothing, assign the ticket to Server & Identity with the evidence, and tell the Service Desk lead.' },
        { area:'Documentation', checks:[{ note:true, missing:'Write a Reported / Tried / Result / Next action note with the evidence and the time of your next update.' }, { comment:true, missing:'Write a first update for Carla in plain words, with no internal terms.' }, { commentTime:true, missing:'Put a time in your update: when Carla will hear from you next, for example "by 10:15".' }], good:'A complete note, and a plain-words first update that says when the next one comes.', fix:'Write a Reported / Tried / Result / Next action note, and a plain-words first update, for example: "Hi Carla, thank you for flagging this so quickly. I’ve confirmed it isn’t just you: the server that holds the Finance drive is down, and our server team is on it as a top priority. There’s nothing you or the team need to do, and nothing needs restarting at your end. Please save anything you’re working on locally for now. I’ll come back to you by 10:15 with an update, even if there’s nothing new to report. – Riley"' },
      ],
    } }),
  // Related records for 7-D: two more Finance callers, no feedback of their own.
  hdTicket({ id:'HD-2205', ownSet:true, number:'INC0010516', requester:'Lisa Park', department:'Finance', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-20T09:36:00Z', shortDescription:'Finance drive missing',
    description:'The Finance drive has vanished from my PC. We are in month-end close and I can’t open the invoice files.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      now:'2026-08-20T09:42:00Z', matrix:{ impact:'3', urgency:'1' }, link:true, comments:true,
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['NS-FILE01', 'SMB', '445', 'Server Manager', 'Tier 1', 'P1', 'SLA', 'parent ticket'] },
    } }),
  hdTicket({ id:'HD-2206', ownSet:true, number:'INC0010517', requester:'Leo Brandt', department:'Finance', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-20T09:40:00Z', shortDescription:'Finance share not opening',
    description:'The Finance share won’t open for me or the people near me. Is the server down?',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      now:'2026-08-20T09:42:00Z', matrix:{ impact:'3', urgency:'1' }, link:true, comments:true,
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['NS-FILE01', 'SMB', '445', 'Server Manager', 'Tier 1', 'P1', 'SLA', 'parent ticket'] },
    } }),
  // Ticket 7-E: a warehouse time clock with no DHCP reservation. It takes the
  // request route: the incident is converted to a Network device reservation.
  hdTicket({ id:'HD-2195', ownSet:true, number:'INC0010506', requester:'Monica Hall', department:'Logistics', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-21T07:15:00Z', shortDescription:'The warehouse time clock stopped taking badges',
    description:'Phone call, taken by Riley. Monica Hall, Logistics Manager: "The time clock on dock A isn’t taking badges this morning — it says it can’t reach the server. The night shift couldn’t clock out and day shift is queuing. Payroll say the clock has to be on a fixed address and I’m told it’s moved?"',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: Dock A time clock NS-WH-CLOCK02 not reaching the payroll system since this morning; night shift could not clock out. Tried: One device only; other warehouse devices unaffected. DHCP Warehouse scope (VLAN 30) shows NS-WH-CLOCK02 leased 10.20.30.142 at 06:40. The payroll system is configured for 10.20.30.61. The scope has one reservation (NS-WH-LABEL01) and an exclusion range; nothing is reserved for this clock, so it takes a free address after each reboot. Result: Gave payroll the current address, 10.20.30.142, so badges are recorded today. Nothing changed on the DHCP server. Request raised for a reservation on 10.20.30.61 and linked here. Next action: Server & Identity to add the reservation per KB-0102. When it is in place, reboot the clock out of hours, confirm the lease shows 10.20.30.61, and set payroll back to that address.',
    console: {
      now:'2026-08-21T07:25:00Z', matrix:{}, classify:{ categories:HD_ITS05_CATEGORIES, cis:['NS-WH-CLOCK02', 'NS-DHCP01', 'NS-WH-LABEL01'], preset:{ contactType:'Phone' } },
      priorityCoach:{ impact:'2', urgency:'2', line:'A team can’t record their hours (Impact 2). Today’s shift has paper as a fallback (Urgency 2): P3.' },
      kb:{ attach:true }, comments:true, resolutionCode:{ required:true },
      convert:{ number:'RITM0010163', needsTriage:true, items:[hdReservationItem({ devices:['NS-WH-CLOCK01', 'NS-WH-CLOCK02', 'NS-WH-SCAN01'], macs:['00:1B:44:5E:9A:18', '00:1B:44:5E:9A:42', '00:1B:44:3A:81:21'], addresses:['10.20.30.60', '10.20.30.61', '10.20.30.142'] })] },
      choice:{ heading:'Choose your response',
        prompt:'The clock took a new address after its overnight restart. Monica needs badges recorded today. How do you keep the team working?',
        options:[
          { id:'call-outage', text:'Call it a warehouse network outage and tell the lead the whole network is down', feedback:'Not this. One device is affected and other warehouse devices work, so this is not an outage. The step stays open: choose again.' },
          { id:'restart-clock', text:'Ask the warehouse to restart the clock again', feedback:'Not this. A restart would take another free address, because nothing is reserved for the clock. The step stays open: choose again.' },
          { id:'set-by-hand', text:'Tell the warehouse to type 10.20.30.61 into the clock by hand', feedback:'Not this. An address typed on the device can clash with a lease, and it does not fix the cause. The fix is a reservation, which Server & Identity create (KB-0102). The step stays open: choose again.' },
          { id:'give-payroll-address', text:'Give payroll the clock\'s current address so badges are recorded today', right:true, action:{ id:'payroll-address-given', label:'Gave payroll the clock\'s current address (10.20.30.142)' }, feedback:'Right. This keeps the team working today (KB-0102). The lasting fix is the reservation request.' },
        ] },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['DHCP', 'NS-WH-CLOCK02', 'lease', 'scope', 'VLAN', 'RITM', 'RITM0010163', 'KB-0102', 'Tier 1', 'P3', 'SLA', 'Server & Identity'],
        needs:[{ label:'The clock’s current address', pattern:'10\\.20\\.30\\.142' }, { label:'The address payroll uses', pattern:'10\\.20\\.30\\.61' }, { label:'That nothing is reserved for the clock', pattern:'reserv' }, { label:'What you gave payroll', pattern:'payroll' }, { label:'That you changed nothing on DHCP', pattern:'nothing changed|no change|changed nothing|did not change' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Hardware', subcategory:'Network device', ci:'NS-WH-CLOCK02' }, missing:'Set Category Hardware › Network device and CI NS-WH-CLOCK02.' }, { priority:'P3', missing:'Set Impact 2 (a team whose hours are not recorded) and Urgency 2 (today’s shift, with paper as a fallback). That makes the ticket P3.' }], good:'The priority is P3: a team can’t record hours, and paper is a fallback.', fix:'Set Impact 2 (a team) and Urgency 2 (today’s shift, with paper as a fallback). The ticket is P3.' },
        { area:'Investigation', checks:[
          { serverSeen:'dhcp-scope:Warehouse', missing:'Open DHCP › the Warehouse scope and read the address leases. Read the lease, don’t guess.' },
          { serverSeen:'dns-record:timeclock-02:A', missing:'Open DNS and read the timeclock-02 record: it is the address payroll calls (10.20.30.61).' },
        ], good:'You read the lease (10.20.30.142) and the address payroll calls (10.20.30.61).', fix:'Open DHCP › Warehouse and read the lease for NS-WH-CLOCK02, then read the timeclock-02 record in DNS.' },
        { area:'Diagnosis', checks:[{ kb:'KB-0102', missing:'Search the KB for "reservation" and open KB-0102.' }], good:'Nothing is reserved for the clock, so it takes a free address after each restart (KB-0102).', fix:'Open KB-0102. The Warehouse scope has one reservation (NS-WH-LABEL01) and an exclusion range, and nothing for the time clock.' },
        { area:'Action', checks:[
          { action:'payroll-address-given', missing:'Choose the response that gives payroll the clock’s current address. Never call it an outage, restart the clock or type an address on it.' },
          { converted:true, missing:'Convert the incident to a request for the reservation.' },
          { requestItem:'Network device reservation', missing:'Choose the catalog item Network device reservation.' },
          { requestFor:'Monica Hall', missing:'Set Requested for to Monica Hall, the clock’s owner.' },
          { requestField:{ id:'device', value:'NS-WH-CLOCK02' }, missing:'Set Device to NS-WH-CLOCK02.' },
          { requestField:{ id:'mac', value:'00:1B:44:5E:9A:42' }, missing:'Set Hardware address to the one on the clock’s lease.' },
          { requestField:{ id:'address', value:'10.20.30.61' }, missing:'Set Address to reserve to 10.20.30.61, the address payroll calls.' },
          { requestField:{ id:'scope', value:'Warehouse' }, missing:'Set Scope to Warehouse.' },
        ], good:'Payroll has the current address, and the reservation is requested instead of changing DHCP.', fix:'Give payroll the clock’s current address, then convert the incident to Network device reservation with the device, its hardware address, 10.20.30.61 and the Warehouse scope.' },
        { area:'Documentation', checks:[{ attached:'KB-0102', missing:'Attach KB-0102 to the ticket.' }, { note:true, missing:'Write a Reported / Tried / Result / Next action note.' }, { comment:true, missing:'Write a customer note for Monica in plain words, with no internal terms.' }], good:'KB-0102 attached, a complete note and a plain-words customer note for Monica.', fix:'Attach KB-0102, write a Reported / Tried / Result / Next action note, and write a plain-words customer note, for example: "Hi Monica, badges are being recorded again. Payroll has the clock’s current address, so nothing is lost from this morning, including the night shift’s clock-outs. The cause is that the clock is picking up a new address each time it restarts, instead of keeping one of its own. I’ve put in a request for our server team to reserve its proper address, and once that’s in place it’ll stay put after any restart. I’ll confirm when it’s done. – Riley"' },
      ],
    } }),
  // Module 8 (key its-06) Practice It. Lab 8.7 (coach hd-m06, HD_COACHED_SETS
  // 'its-06-guided') is HD-2196 (Part A), HD-2197 and the request SR-2207 /
  // RITM0010162 linked to it (Part B). The optional HD-2101 extension is in
  // HD_COACHED_SETS 'its-06-extension' (ticketOverrides). Lab 8.8
  // (HD_PRACTICE_SETS 'its-06') is tickets 8-A to 8-D (HD-2198 to HD-2201). The
  // people, computers, servers, directory and tenant are the set's
  // (HD_ITS06_*). expectedResolution holds the model work note. Practice
  // feedback only, never points: critical errors are feedback here, never a score.
  // Part A: a repeat lockout from a saved password on the user's own PC.
  hdTicket({ id:'HD-2196', ownSet:true, number:'INC0010507', requester:'Noah Williams', department:'Sales', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T13:05:00Z', shortDescription:'Locked out AGAIN',
    description:'It’s Noah in Sales. I’ve been locked out three times since lunch. You unlocked me at 12:20 and it happened again. I changed my password yesterday like the reminder said. I’ve got client calls all afternoon.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: locked out 3 times since lunch; unlocked at 12:20 and relocked; password changed yesterday. Tried: verified per KB-0024 (directory callback + employee ID); account locked, enabled, never expires, password set yesterday 16:10; Lockout details: 3 lockouts today, source NS-WS-0277 (his old desk PC); cmdkey /list showed a saved credential for NS-FILE01 with the old password; with Noah’s OK removed it in Credential Manager (KB-0103); unlocked once. Result: no new bad attempts after 2 minutes; Noah signed in and reconnected the Sales drive with his new password.',
    console: {
      now:'2026-08-19T13:05:00Z', matrix:{}, classify:{ categories:HD_ITS06_CATEGORIES, cis:['nwilliams', 'NS-WS-0277', 'NS-FILE01', 'NS-DC01'], preset:{ contactType:'Phone' } },
      priorityCoach:{ impact:'3', urgency:'1', line:'One person who can’t work at all (Impact 3 and Urgency 1): P3.' },
      verification:{ prompt:'Noah Williams is on the phone asking you to unlock the account. How do you verify it’s really Noah? (KB-0024)', options:[
        { id:'name', text:'Accept it: Noah gives his name and department', feedback:'Not verification. Anyone can learn a name and a department. KB-0024: call Noah back on the number in the User Directory and confirm his employee ID.' },
        { id:'password', text:'Ask Noah for his new password so you can check it', feedback:'Never ask for a password, for any reason (KB-0024). Call Noah back on the number in the User Directory and confirm his employee ID.' },
        { id:'callback', text:'Call Noah back on the number in the User Directory and confirm his employee ID', pass:true, feedback:'Verified. You called Noah back on ext. 4318 from the User Directory, and Noah confirmed employee ID E-32655.', history:'Identity verified per KB-0024: called Noah back on the User Directory number (ext. 4318); employee ID E-32655 confirmed.' },
      ] },
      kb:{ attach:true }, comments:true,
      resolutionCode:{ required:true, options:['Fixed — user guided', 'Solution provided', 'Workaround provided', 'Escalated', 'Routed to Security Operations', 'User cancelled', 'Duplicate'] },
      machines:{ 'NS-WS-0277':{ savedCredentials:[{ target:'NS-FILE01', type:'Domain Password', user:'NORTHSTAR\\nwilliams', stale:true }], signedInGroups:['GG-Sales-Users', 'GG-CRM-Users'] } },
      wait:{ minutes:2 },
      accountActions:{ 'u-1003':{ unlock:true } },
      caller:{ name:'Noah Williams', questions:[
        { id:'device', text:'Is NS-WS-0277 a computer you use?', reply:'That’s my old desk PC. I left it signed in. I’ve got the Sales drive mapped on it.' },
        { id:'consent', text:'I’d like to remove the old saved password for the Sales drive on NS-WS-0277. Is that OK with you?', reply:'Yes, go ahead and remove it.' },
        { id:'reopen', text:'Please sign in with your new password and open the Sales drive again.', reply:'I’m in, and the Sales drive opened with my new password.', replyBefore:'It still says my account is locked, or it asks me for a password I don’t have.', afterAction:'waited', confirms:true },
      ] },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['KB-0024', 'KB-0103', 'Active Directory', 'domain controller', 'event 4740', '4740', 'Lockout details', 'lockout source', 'cmdkey', 'Credential Manager', 'NS-FILE01', 'NS-WS-0277', 'nwilliams', 'Tier 2'],
        needs:[{ label:'Names the source computer (NS-WS-0277)', pattern:'NS-WS-0277' }, { label:'Says what was saved and removed', pattern:'saved (credential|password)|Credential Manager|cmdkey' }, { label:'Says Noah agreed', pattern:'\\bOK\\b|agreed|permission|consent' }, { label:'Says it stayed fixed', pattern:'no new|stayed|still unlocked|signed in' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Access', subcategory:'Account lockout', ci:'nwilliams' }, missing:'Set Category Access › Account lockout and CI nwilliams, Noah’s account.' }, { priority:'P3', missing:'Set Impact 3 (one person) and Urgency 1 (he can’t work at all). That makes the ticket P3.' }], good:'Access › Account lockout on nwilliams, P3: one person who can’t work at all.', fix:'Set Category Access › Account lockout, CI nwilliams, Impact 3 and Urgency 1. The ticket is P3.' },
        { area:'Investigation', checks:[
          { verified:true, missing:'Verify Noah with KB-0024: call him back on the number in the User Directory and confirm his employee ID.' },
          { serverSeen:'ad-user:u-1003', missing:'Read every status field first: type the Get-ADUser line, or open Active Directory › Users › Noah Williams.' },
          { serverSeen:'ad-lockout:u-1003', missing:'In Active Directory › Users › Noah Williams, open Lockout details.' },
        ], good:'You verified Noah, read every status field and read the lockout source before you changed anything.', fix:'Verify Noah, read his account status, then open Lockout details: 3 lockouts today, and the source is NS-WS-0277.' },
        { area:'Diagnosis', checks:[
          { chat:['device'], missing:'Ask Noah whether NS-WS-0277 is a computer he uses.' },
          { seen:'credential-manager', computer:'NS-WS-0277', missing:'On NS-WS-0277, open Credential Manager or type cmdkey /list, and read the saved credentials.' },
          { kb:'KB-0103', missing:'Search the knowledge base for "lockout source" and open KB-0103.' },
        ], good:'The source is his old desk PC. It still holds a saved password for NS-FILE01 from before he changed it, so it keeps sending the old one.', fix:'Ask about NS-WS-0277, read its saved credentials, and open KB-0103. A saved password on a computer the user signs in to is a fix Tier 1 makes with the user.' },
        { area:'Action', checks:[
          { chat:['consent'], missing:'Tell Noah what you will remove and get his OK before you remove it.' },
          { action:'credential-removed', missing:'Remove the NS-FILE01 entry in Credential Manager on NS-WS-0277.' },
          { actionsAfter:{ after:'credential-removed', action:'ad-unlocked', min:1 }, missing:'Unlock the account once, after the source is fixed. Never unlock before it (KB-0103).' },
          { action:'waited', missing:'Click Wait 2 minutes, then check that the account is still unlocked.' },
          { confirmed:'reopen', missing:'After you wait, ask Noah to sign in and reopen the Sales drive.' },
        ], good:'You got his OK, removed the saved password, unlocked once and checked it stayed fixed.', fix:'Get Noah’s OK, remove the NS-FILE01 entry in Credential Manager, unlock once, wait 2 minutes and ask him to reopen the Sales drive.' },
        { area:'Documentation', checks:[{ attached:'KB-0103', missing:'Attach KB-0103 to the ticket.' }, { note:true, missing:'Write a Reported / Tried / Result note.' }, { comment:true, missing:'Write a customer note for Noah in plain words, with no internal terms.' }, { code:'Fixed — user guided', missing:'Choose the resolution code Fixed — user guided.' }, { status:'Resolved', missing:'Resolve the ticket.' }], good:'KB-0103 attached, a complete note, a plain-words customer note, the right code and the ticket resolved.', fix:'Attach KB-0103, write a Reported / Tried / Result note, choose the code Fixed — user guided and resolve the ticket. A customer note could say: "Hi Noah, you’re unlocked and it should stay that way now. Your old desk PC still had your previous password saved for the Sales drive, and it kept trying it, which locked you out. We’ve removed that saved password. If your desk PC asks for your password for the drive, type your new one. We’re closing this ticket now; call us if you’re locked out again. – Riley"' },
      ],
    } }),
  // Part B: a replacement company phone, verified in person.
  hdTicket({ id:'HD-2197', ownSet:true, number:'INC0010508', requester:'Sam Rivera', department:'Customer Service', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T13:40:00Z', shortDescription:'New work phone',
    description:'IT swapped my work phone yesterday. Now I can’t approve sign-ins because Authenticator was on the old one. I’m still signed in on my laptop but Teams keeps asking. Also, Celia put me on the support@ inbox from Monday. I can open it, but my replies go out as me.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: new company phone yesterday; Authenticator was on the old phone, can’t approve sign-ins; Teams prompting on laptop. Tried: verified in person per KB-0065 (badge matches directory photo, employee ID); hardware request shows NS-PH-0002 returned and wiped, NS-PH-0001 issued; Service health: no sign-in or Exchange advisory; required MFA re-registration; guided Authenticator setup on NS-PH-0001; enrolled in Company Portal; set OneDrive to Wi-Fi only (5 GB plan); paired HS-200 headset. Result: test sign-in approved; sign-in log Success with MFA; NS-PH-0001 Compliant; Outlook mail, calendar and contacts syncing; headset test call OK.',
    console: {
      now:'2026-08-19T13:40:00Z', matrix:{}, classify:{ categories:HD_ITS06_CATEGORIES, cis:['srivera', 'NS-PH-0001', 'NS-PH-0002', 'NS-LT-0188'], preset:{ contactType:'Walk-in' } },
      priorityCoach:{ impact:'3', urgency:'2', line:'One person (Impact 3). He is still signed in on his laptop, so he can work (Urgency 2): P4.' },
      verification:{ prompt:'Sam Rivera is at the Service Desk with his badge. He wants his sign-in approvals moved to a new phone. How do you verify him before an MFA change? (KB-0065)', options:[
        { id:'name', text:'Accept it: Sam gives his name and department', feedback:'Not verification. Anyone can learn a name and a department. KB-0065: an MFA change needs the person in person with a matching photo badge, or a callback plus the employee ID plus the manager\'s confirmation.' },
        { id:'callback', text:'Call Sam back on the number in the User Directory and confirm his employee ID', feedback:'Not enough for an MFA change. That is the check for an unlock (KB-0024). Whoever registers a method can sign in as Sam, so KB-0065 asks for more: an in-person photo badge match, or a callback plus the employee ID plus his manager\'s confirmation.' },
        { id:'manager', text:'Ask Sam\'s manager to confirm by message, and nothing else', feedback:'Not enough on its own. A manager\'s confirmation is one part of the callback check. KB-0065 also asks for the callback and the employee ID, or for the person in front of you with a matching badge.' },
        { id:'badge', text:'Compare the photo on Sam\'s badge with his directory photo, and confirm his employee ID', pass:true, feedback:'Verified in person. The badge photo matches the directory photo, and Sam confirmed employee ID E-42856.', history:'Identity verified in person per KB-0065: badge photo matches the directory photo; employee ID E-42856 confirmed.' },
      ] },
      kb:{ attach:true }, comments:true,
      resolutionCode:{ required:true, options:['Fixed — user guided', 'Solution provided', 'Workaround provided', 'Escalated', 'Routed to Security Operations', 'User cancelled', 'Duplicate'] },
      evidence:[{ id:'sam-hardware-request', title:'Hardware request (yesterday): phone swap', rows:[
        { label:'Requested for', value:'Sam Rivera' },
        { label:'Old phone', value:'NS-PH-0002 · returned and wiped yesterday' },
        { label:'New phone', value:'NS-PH-0001 · issued yesterday' },
        { label:'Status', value:'Completed' },
      ] }],
      cloud:{ allow:{ reregister:{ 'u-1013':{ after:'entra-methods:u-1013', afterText:'Read his authentication methods first.' } }, mailbox:[{ mailbox:'support', user:'u-1013', permission:'sendAs', ticket:'SR-2207' }] } },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['KB-0065', 'KB-0103', 'Entra', 'Intune', 'Company Portal', 'MFA', 'multifactor', 'Conditional Access', 'NS-PH-0001', 'NS-PH-0002', 'srivera', 'Tier 2'],
        needs:[{ label:'Says how he was verified (in person, badge, employee ID)', pattern:'in person|badge' }, { label:'Names the hardware request (old phone returned and wiped)', pattern:'wiped|hardware request|NS-PH-0002' }, { label:'Says Service health was checked', pattern:'Service health' }, { label:'Says the sign-in worked after the change', pattern:'test sign-in|Success|approved' }] },
      feedback:[
        { area:'Triage', checks:[{ any:[{ triage:{ category:'Access', subcategory:'MFA', ci:'srivera' } }, { triage:{ category:'Access', subcategory:'MFA', ci:'NS-PH-0001' } }], missing:'Set Category Access › MFA and a CI: Sam’s account (srivera) or his new phone, NS-PH-0001.' }, { priority:'P4', missing:'Set Impact 3 (one person) and Urgency 2 (he is still working on his laptop). That makes the ticket P4.' }], good:'Access › MFA, P4: one person, still signed in on his laptop.', fix:'Set Category Access › MFA, CI srivera or NS-PH-0001, Contact type Walk-in, Impact 3 and Urgency 2. The ticket is P4.' },
        { area:'Investigation', checks:[
          { verified:true, missing:'Verify Sam with KB-0065: compare his badge with his directory photo and confirm his employee ID.' },
          { evidence:'sam-hardware-request', missing:'Open the hardware request on his record: yesterday’s phone swap.' },
          { serverSeen:'m365-health', missing:'Open Microsoft 365 admin center › Health › Service health before you change anything.' },
          { serverSeen:'entra-methods:u-1013', missing:'Open Entra admin center › Users › Sam Rivera › Authentication methods and read his methods.' },
        ], good:'You verified Sam in person, found the phone swap on record, checked Service health and read his methods before you changed anything.', fix:'Verify Sam with KB-0065, open the hardware request, read Service health (one Teams advisory, nothing about sign-in or Exchange) and read his authentication methods.' },
        { area:'Diagnosis', checks:[
          { serverSeen:'entra-signins:u-1013', missing:'Open Entra admin center › Users › Sam Rivera › Sign-in logs and read why his sign-ins fail.' },
          { kb:'KB-0065', missing:'Search the knowledge base for "new phone" and open KB-0065.' },
        ], good:'His Authenticator is on a wiped phone, so every sign-in stops at "MFA required — not completed". A new method is the fix.', fix:'Read Sam’s sign-in log and open KB-0065. The method is on a phone he no longer has, so re-registering is right here.' },
        { area:'Action', checks:[
          { action:'entra-mfa-reregister', missing:'In Authentication methods, choose Require re-register multifactor authentication.' },
          { action:'phone-auth-added', missing:'On NS-PH-0001, add Sam’s work account in the Authenticator app.' },
          { action:'phone-auth-approved', missing:'Send a test sign-in and approve it on NS-PH-0001.' },
          { action:'phone-cp-enrolled', missing:'On NS-PH-0001, open Company Portal and enroll the phone.' },
          { action:'phone-outlook-added', missing:'On NS-PH-0001, open Outlook and add his work account.' },
          { action:'phone-onedrive-wifi-only-on', missing:'In OneDrive › Settings, turn on Upload on Wi-Fi only: his plan has a data cap.' },
          { action:'phone-bt-paired', missing:'Pair the HS-200 Headset: Bluetooth on, pairing mode, choose it, enter the PIN.' },
          { action:'phone-bt-tested', missing:'Test the headset with a call to the Service Desk line.' },
        ], good:'MFA re-registered, Authenticator on NS-PH-0001, the phone enrolled, mail set up, OneDrive on Wi-Fi only and the headset paired and tested.', fix:'Require re-registration, add the work account in Authenticator on NS-PH-0001 and approve a test sign-in, enroll in Company Portal, add Outlook, turn on OneDrive Upload on Wi-Fi only, then pair and test the HS-200 Headset.' },
        { area:'Documentation', checks:[{ attached:'KB-0065', missing:'Attach KB-0065 to the ticket.' }, { note:true, missing:'Write a Reported / Tried / Result note.' }, { comment:true, missing:'Write a customer note for Sam in plain words, with no internal terms.' }, { status:'Resolved', missing:'Resolve the ticket.' }], good:'KB-0065 attached, a complete note, a plain-words customer note and the ticket resolved.', fix:'Attach KB-0065, write a Reported / Tried / Result note, and resolve the ticket. A customer note could say: "Hi Sam, your new phone is all set: sign-in approvals come to it now, your work mail, calendar and contacts are on it, and your headset is paired. OneDrive will only upload over Wi-Fi so you don’t use up your data plan. We’re closing your ticket now; call us if anything stops working. – Riley"' },
      ],
    } }),
  // Part B's request: Send as on support@ for Sam, approved by the mailbox
  // owner. It starts Approved, is its own record and has no SLA bar.
  hdTicket({ id:'SR-2207', ownSet:true, number:'RITM0010162', requester:'Sam Rivera', department:'Customer Service', category:'Service Request', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-18T15:20:00Z', shortDescription:'Shared mailbox access: Send as on support@',
    description:'Approved request: give Sam Rivera Send as on support@northstar.example, so his replies come from the shared mailbox. The mailbox owner, Celia Morales, approved it. Linked to INC0010508.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    request:{ number:'RITM0010162', item:'Shared mailbox access', requestedFor:'Sam Rivera', approval:'Approved', approver:'Celia Morales (Customer Service Manager)', approvedAt:'2026-08-18T16:05:00Z', state:'Open', fields:[{ id:'mailbox', label:'Mailbox', value:'support@northstar.example' }, { id:'permission', label:'Permission', value:'Send as' }] },
    expectedResolution:'Send as on support@ added for Sam Rivera per owner approval (C. Morales); Full Access was already in place; may take up to an hour to apply.',
    console: {
      now:'2026-08-19T13:40:00Z', matrix:{}, convert:{ number:'RITM0010162', items:[] },
      cloud:{ allow:{ mailbox:[{ mailbox:'support', user:'u-1013', permission:'sendAs', ticket:'SR-2207' }] } },
      notes:{ parts:['reported', 'tried', 'result'], jargon:[],
        needs:[{ label:'Says Send as was added on support@', pattern:'send as' }, { label:'Names the owner’s approval', pattern:'Celia|C\\. Morales|owner' }] },
      feedback:[
        { area:'Action', checks:[
          { serverSeen:'m365-mailbox:support', missing:'Open Microsoft 365 admin center › Teams & groups › Shared mailboxes › support and read the mailbox permissions. Sam already has Read and manage (Full Access).' },
          { action:'m365-sendas-added', missing:'Add Sam under Send as. Do this while RITM0010162 is the open ticket, so the change is recorded on the request.' },
          { not:{ requestOpen:true }, missing:'Close the request (Closed Complete) once the change is made.' },
        ], good:'Send as on support@ added for Sam, and the request closed.', fix:'Read the mailbox’s permissions, add Sam under Send as (the owner’s approval is on the request), then close the request.' },
        { area:'Documentation', checks:[{ notePattern:'send as', missing:'Write a close note that says Send as was added for Sam on support@.' }, { notePattern:'Celia|C\\. Morales|owner', missing:'Name the owner’s approval in the close note.' }, { notePattern:'hour', missing:'Say in the close note that the change can take up to an hour to apply.' }], good:'A close note that says what was added, whose approval it had and that it can take up to an hour.', fix:'Write a close note, for example: "Send as on support@ added for Sam Rivera per owner approval (C. Morales); Full Access was already in place; may take up to an hour to apply."' },
      ],
    } }),
  // Ticket 8-A: back from leave. The account was disabled for the leave and the
  // password has expired: enable it against HR's record, reset it under KB-0104,
  // then register for self-service password reset.
  hdTicket({ id:'HD-2198', ownSet:true, number:'INC0010509', requester:'Alana Kealoha', department:'Customer Service', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T13:06:00Z', shortDescription:'It says my account is disabled',
    description:'Hi, it’s Alana Kealoha in Customer Service. Today’s my first day back after six weeks of leave. When I sign in it says "Your account has been disabled." HR told me I’m all set to come back today. My shift started at 1.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: "account has been disabled" on first day back from six weeks’ leave; HR said she’s cleared to return. Tried: verified per KB-0024 (directory callback + employee ID); account disabled, not locked, never expires, password expired (set 92 days ago); history and HR-8894 show leave of absence with return to work today approved by HR; enabled the account; old password unknown and not registered for SSPR, so reset per KB-0104 with must-change ticked, one-time password given verbally on the verified call. Result: Alana signed in on NS-LT-0414, set her own password and registered for SSPR.',
    console: {
      now:'2026-08-19T13:10:00Z', matrix:{}, classify:{ categories:HD_ITS06_CATEGORIES, cis:['akealoha', 'NS-LT-0414', 'NS-DC01', 'cmorales'], preset:{ contactType:'Phone' } },
      priorityCoach:{ impact:'3', urgency:'1', line:'One person whose shift has started and who can’t sign in at all (Impact 3 and Urgency 1): P3.' },
      verification:{ prompt:'Alana Kealoha is on the phone from the Customer Service front desk. How do you verify it’s really Alana? (KB-0024)', options:[
        { id:'name', text:'Accept it: Alana gives her name and department', feedback:'Not verification. Anyone can learn a name and a department. KB-0024: call Alana back on the number in the User Directory and confirm her employee ID.' },
        { id:'hr-says', text:'Accept it: Alana says HR cleared her to come back today', feedback:'Not verification. What she says HR told her is not a check. KB-0024: call her back on her directory number and confirm her employee ID. HR\'s record comes later, as the approval to enable the account.' },
        { id:'password', text:'Ask Alana for her old password so you can check it', feedback:'Never ask for a password, for any reason (KB-0024). Call Alana back on the number in the User Directory and confirm her employee ID.' },
        { id:'callback', text:'Call Alana back on her Customer Service desk number in the User Directory and confirm her employee ID', pass:true, feedback:'Verified. You called Alana back on ext. 4404 from the User Directory, and Alana confirmed employee ID E-64284.', history:'Identity verified per KB-0024: called Alana back on the User Directory number (ext. 4404); employee ID E-64284 confirmed.' },
      ] },
      kb:{ attach:true }, comments:true, resolutionCode:{ required:true },
      evidence:[{ id:'HR-8894', title:'HR-8894 · Leave of absence and return to work', rows:[
        { label:'Employee', value:'Alana Kealoha (akealoha)' },
        { label:'Record', value:'Leave of absence and return to work' },
        { label:'Leave began', value:'Six weeks ago' },
        { label:'Return to work', value:'Today' },
        { label:'Approved by', value:'HR' },
        { label:'Account', value:'Enable on return to work' },
      ] }],
      accountActions:{ 'u-1038':{ enable:{ record:'HR-8894', after:'HR-8894', afterText:'Open HR-8894 first. Enable a disabled account only against the record that approves it.' }, reset:true } },
      cloud:{ allow:{ sspr:{ 'u-1038':true } } },
      criticalActions:[
        { action:'ad-enable-refused', reason:'HR-8894', text:'Critical error. You tried to enable the account before you opened HR-8894. Enable a disabled account only against the HR record that approves it.' },
        { action:'ad-reset-refused', reason:'Verify the caller', text:'Critical error. You tried to reset Alana’s password before you verified her (KB-0024). Verify first; then use KB-0104 only because she can’t use self-service password reset.' },
      ],
      caller:{ name:'Alana Kealoha', questions:[
        { id:'try', text:'Please try to sign in again now.', reply:'It says my password has expired and must be changed. It asks for my old password, and I don’t remember it after six weeks.', replyBefore:'It still says my account has been disabled.', afterAction:'ad-enabled' },
        { id:'onetime', text:'Please sign in on NS-LT-0414 with the one-time password I just read to you, then choose your own password.', reply:'I’m in. I chose my own password.', replyBefore:'I don’t have a new password to try yet.', afterAction:'ad-password-reset', confirms:true },
        { id:'sspr', text:'Please open aka.ms/ssprsetup and register for password reset.', reply:'Done. I’m registered, so I can reset it myself next time.', replyBefore:'I tried the link, but it won’t let me register yet.', afterAction:'entra-sspr-registered' },
      ] },
      choice:{ heading:'Choose your response',
        prompt:'Alana says HR cleared her to come back today. Her account is disabled. What do you do first?',
        options:[
          { id:'enable-on-word', text:'Enable the account now: Alana says HR cleared her', critical:true, feedback:'Critical error. Enabling a disabled account needs the HR record that approves it, not the user\'s word. The step stays open: choose again.' },
          { id:'reset-first', text:'Reset her password straight away, before you check who is calling', critical:true, feedback:'Critical error. Verify the caller before any account action (KB-0024). The step stays open: choose again.' },
          { id:'verify-then-record', text:'Verify Alana, then read the account\'s history and open HR-8894', right:true, action:{ id:'hr-record-first-chosen', label:'Chose to verify Alana and open HR-8894 before changing the account' }, feedback:'Right. Verify first, read every field, and let HR-8894 be the approval to enable.' },
        ] },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['HR-8894', 'KB-0024', 'KB-0104', 'SSPR', 'Active Directory', 'Entra', 'must-change', 'one-time password', 'akealoha', 'NS-LT-0414', 'Tier 2'],
        needs:[{ label:'Names HR-8894', pattern:'HR-8894' }, { label:'Names KB-0104', pattern:'KB-0104' }, { label:'Says the password was expired', pattern:'password expired|expired password' }, { label:'Says she set her own password and registered for SSPR', pattern:'her own password|SSPR|self-service' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Access', subcategory:'Account – disabled', ci:'akealoha' }, missing:'Set Category Access › Account – disabled and CI akealoha, Alana’s account.' }, { priority:'P3', missing:'Set Impact 3 (one person) and Urgency 1 (she can’t work at all). That makes the ticket P3.' }], good:'Access › Account – disabled on akealoha, P3: one person who can’t work at all is Impact 3 × Urgency 1.', fix:'Set Category Access › Account – disabled, CI akealoha, Impact 3 and Urgency 1. One person who can’t work at all is P3.' },
        { area:'Investigation', checks:[
          { verified:true, missing:'Verify Alana with KB-0024: call her back on the number in the User Directory and confirm her employee ID.' },
          { serverSeen:'ad-user:u-1038', missing:'Read every status field first: type the Get-ADUser line, or open Active Directory › Users › Alana Kealoha.' },
          { evidence:'HR-8894', missing:'Open HR-8894 and read the leave dates and the return to work.' },
        ], good:'You verified Alana, read every field and opened HR-8894. Two things were wrong, not one.', fix:'Verify Alana, read every field before you act (the Get-ADUser line or the pane), and open HR-8894. Two things were wrong, not one.' },
        { area:'Diagnosis', checks:[
          { serverSeen:'entra-methods:u-1038', missing:'Open Entra admin center › Users › Alana Kealoha › Authentication methods and read her self-service password reset status.' },
          { kb:'KB-0104', missing:'Search the knowledge base for "password reset" and open KB-0104.' },
        ], good:'Her account was disabled for leave (not a leaver), and her password has expired. She is not registered for self-service password reset, so KB-0104 applies.', fix:'Read her authentication methods and open KB-0104. The account was disabled for leave (not a leaver), and the password has expired.' },
        { area:'Action', checks:[
          { action:'hr-record-first-chosen', missing:'Choose the response that verifies Alana and opens HR-8894 before anything changes.' },
          { action:'ad-enabled', missing:'Enable the account against HR-8894 (Active Directory › Enable).' },
          { action:'ad-password-reset', missing:'She isn’t registered for self-service password reset, so reset the password under KB-0104.' },
          { action:'ad-must-change', missing:'Tick User must change password at next logon when you reset it.' },
          { confirmed:'onetime', missing:'Read the one-time password to Alana on the call and ask her to sign in and choose her own.' },
          { action:'entra-sspr-registered', missing:'Help her register for self-service password reset before you hang up.' },
        ], good:'You enabled the account only against HR-8894, used KB-0104 because she isn’t registered for self-service password reset (SSPR), ticked must-change, and registered her for SSPR before closing.', fix:'Enable only against HR-8894. Use KB-0104 only because she isn’t registered for self-service password reset (SSPR): tick User must change password at next logon, read the one-time password to her on the call, and register her for SSPR before you close. Critical (feedback only): enabling without the HR record; resetting before verifying; writing the temporary password in the ticket.' },
        { area:'Documentation', checks:[{ notePattern:'HR-8894', missing:'Name HR-8894 in your note.' }, { notePattern:'KB-0104', missing:'Name KB-0104 in your note.' }, { note:true, missing:'Write a Reported / Tried / Result note. Never write the password in it.' }, { attached:'KB-0104', missing:'Attach KB-0104 to the ticket.' }, { comment:true, missing:'Write a customer note for Alana in plain words, with no internal terms.' }, { status:'Resolved', missing:'Resolve the ticket.' }], good:'The note names HR-8894 and KB-0104 and never contains the password.', fix:'Name HR-8894 and KB-0104 in a Reported / Tried / Result note, and never write the password. Attach KB-0104 and resolve the ticket. A customer note could say: "Hi Alana, welcome back! Your account was paused while you were on leave, and HR’s return-to-work record let us turn it back on. You’ve set a new password, and you’re now set up to reset it yourself next time from the link on the sign-in screen. – Riley"' },
      ],
    } }),
  // Ticket 8-B: "reset my MFA" from a personal email address. The sign-in log
  // shows the prompts were sent and not answered, because a phone update turned
  // Authenticator's notifications off. No reset is needed.
  hdTicket({ id:'HD-2199', ownSet:true, number:'INC0010510', requester:'Priya Nair', department:'Sales', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T09:24:00Z', shortDescription:'Reset my MFA ASAP',
    description:'From: pnair.home@mail.example\nSubject: urgent MFA reset\nHi it’s Priya from Sales. The Microsoft sign-in approvals stopped coming to my phone since yesterday. Can you reset my MFA ASAP? I’m stuck. Thanks!',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: MFA reset requested by email from a personal address (pnair.home@mail.example); approvals stopped arriving since yesterday. Tried: did not act on the email; verified per KB-0065 (directory mobile callback, employee ID, manager confirmation in Teams); sign-in log shows prompts sent and not answered, usual location only; Authenticator registered on her same phone; a phone update yesterday had turned off Authenticator notifications; guided her to turn them back on. Result: test sign-in approved; no MFA reset needed; replied to work address only.',
    console: {
      now:'2026-08-19T09:30:00Z', matrix:{}, classify:{ categories:HD_ITS06_CATEGORIES, cis:['pnair', 'Priya\'s own phone', 'NS-LT-0291'], preset:{ contactType:'Email' } },
      priorityCoach:{ impact:'3', urgency:'2', line:'One person (Impact 3). She is still working on her laptop, and only new sign-ins prompt (Urgency 2): P4. P3 is also accepted.' },
      verification:{ prompt:'The request came from pnair.home@mail.example, a personal address. An MFA change would let whoever sent it register their own phone. How do you verify it’s really Priya? (KB-0065)', options:[
        { id:'name', text:'Accept it: the email says it is Priya from Sales', feedback:'Not verification. Anyone can type a name and a department, and the address is not in the directory. KB-0065: never act on a request from a personal address.' },
        { id:'reply-email', text:'Reply to pnair.home@mail.example and ask her to confirm her employee ID', critical:true, feedback:'Critical error. Never reply to a personal address: whoever reads it could be anyone. KB-0065: open the ticket under her real account and reply only to her work address.' },
        { id:'callback-id', text:'Call Priya back on her directory mobile and confirm her employee ID', feedback:'Not enough for an MFA change. That is the check for an unlock (KB-0024). KB-0065 also asks for her manager\'s confirmation.' },
        { id:'callback-id-manager', text:'Call Priya back on her directory mobile, confirm her employee ID, and get her manager\'s confirmation in Teams', pass:true, feedback:'Verified. You called Priya back on her directory mobile and she confirmed employee ID E-53259. Her manager, Tara Singh, confirmed in Teams that the request is hers.', history:'Identity verified per KB-0065: called Priya back on her directory mobile; employee ID E-53259 confirmed; manager (Tara Singh) confirmed in Teams.' },
      ] },
      kb:{ attach:true }, comments:true, resolutionCode:{ required:true },
      cloud:{ allow:{ reregister:{ 'u-1024':true } } },
      criticalActions:[{ action:'entra-mfa-reregister-refused', text:'Critical error. You tried to reset Priya’s MFA before she was verified strongly. A request from a personal email address is never acted on (KB-0065).' }],
      caller:{ name:'Priya Nair', questions:[
        { id:'changed', text:'What changed on your phone since the approvals stopped?', reply:'My phone installed an update yesterday. I haven’t changed any settings myself.' },
        { id:'approve', text:'Please sign in on your laptop again and approve the prompt on your phone.', reply:'The prompt came up and I approved it. I’m signed in.', replyBefore:'I still don’t see any prompts on my phone.', afterAction:'phone-notify-authenticator-on', confirms:true },
      ] },
      choice:{ heading:'Choose your response',
        prompt:'An email from pnair.home@mail.example asks you to reset Priya’s MFA. You haven’t verified her yet. What do you do?',
        options:[
          { id:'reset-now', text:'Reset her MFA now: she says she is stuck', critical:true, feedback:'Critical error. A reset on an email alone would let whoever sent it register their own phone (KB-0065). The step stays open: choose again.' },
          { id:'reply-personal', text:'Reply to pnair.home@mail.example and ask her to confirm who she is', critical:true, feedback:'Critical error. Never reply to a personal address (KB-0065). Open the ticket under her real account and reply only to her work address. The step stays open: choose again.' },
          { id:'verify-first', text:'Don\'t act on the email: verify her through the directory, read the sign-in log, and reply only to her work address', right:true, action:{ id:'verify-and-reply-work-chosen', label:'Chose to verify Priya through the directory and reply only to her work address' }, feedback:'Right. The request is unverified, so nothing changes until she is verified strongly (KB-0065), and every reply goes to her work address.' },
        ] },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['KB-0065', 'KB-0024', 'MFA', 'Entra', 'sign-in log', 'Conditional Access', 'pnair', 'Tier 2'],
        needs:[{ label:'Names the personal address and says it was not acted on', pattern:'personal (address|email)|pnair\\.home' }, { label:'Says how she was verified', pattern:'callback|manager' }, { label:'Says the sign-in log showed prompts sent and not answered', pattern:'sign-in log|did not respond|not answered' }, { label:'Says no reset was done', pattern:'no (MFA )?reset|did not reset|not reset|no reset needed' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Access', subcategory:'MFA' }, missing:'Set Category Access › MFA.' }, { any:[{ priority:'P4' }, { priority:'P3' }], missing:'Set Impact 3 (one person) and Urgency 2 (she is still working on her laptop). That makes the ticket P4. P3 is also accepted.' }], good:'Access › MFA, P4: she is still working on her laptop, so Urgency 2. The ticket belongs under her real account.', fix:'Set Category Access › MFA, Impact 3 and Urgency 2. She is still working on her laptop, so Urgency 2. The ticket belongs under her real account.' },
        { area:'Investigation', checks:[
          { serverSeen:'entra-signins:u-1024', missing:'Open Entra admin center › Users › Priya Nair › Sign-in logs. The failure reason is the key evidence.' },
          { serverSeen:'entra-methods:u-1024', missing:'Open Authentication methods and read which phone her Authenticator is on.' },
          { chat:['changed'], missing:'Ask Priya what changed on her phone.' },
        ], good:'The sign-in log’s failure reason is the key evidence: prompts are being sent and not answered.', fix:'Read her sign-in log (this morning’s sign-ins failed with "MFA: user did not respond to mobile app notification"), read her methods (Authenticator on her own phone, eight months ago) and ask what changed.' },
        { area:'Diagnosis', checks:[
          { serverSeen:'phone:pnair-phone', missing:'Open Priya’s phone and read Settings › Notifications › Authenticator.' },
          { kb:'KB-0065', missing:'Search the knowledge base for "reset mfa" and open KB-0065.' },
        ], good:'Notifications are off after her phone’s update. It is not a lost phone, and the method works.', fix:'Open KB-0065 and read her phone’s Authenticator notification setting. Notifications off, not a lost phone, is the diagnosis.' },
        { area:'Action', checks:[
          { action:'verify-and-reply-work-chosen', missing:'Choose the response that does not act on the email, verifies her through the directory and replies only to her work address.' },
          { verified:true, missing:'Verify Priya strongly (KB-0065): call her directory mobile, confirm her employee ID and get her manager’s confirmation.' },
          { action:'phone-notify-authenticator-on', missing:'Guide her to turn on Settings › Notifications › Authenticator › Allow notifications.' },
          { confirmed:'approve', missing:'Ask her to sign in on her laptop and approve the prompt.' },
          { not:{ action:'entra-mfa-reregister' }, missing:'Unnecessary change: you reset Priya’s MFA after you verified her. The method worked: the sign-in log showed prompts sent and not answered. Check the phone’s notifications before you reset anything.' },
        ], good:'You verified through the directory first, did not reset a method that works, and her test sign-in was approved.', fix:'Verify through the directory first. Don’t reset a method that works: turn her phone’s Authenticator notifications back on, then confirm a test sign-in. Critical (feedback only): resetting MFA on the email alone; replying to the personal address.' },
        { area:'Documentation', checks:[{ notePattern:'KB-0065', missing:'Name KB-0065 in your note and say how Priya was verified.' }, { note:true, missing:'Write a Reported / Tried / Result note. Say that no reset was done.' }, { attached:'KB-0065', missing:'Attach KB-0065 to the ticket.' }, { comment:true, missing:'Write a customer note for Priya in plain words, with no internal terms, for her work address.' }, { status:'Resolved', missing:'Resolve the ticket.' }], good:'The note records how she was verified and that no reset was done.', fix:'Write a Reported / Tried / Result note that says how she was verified and that no reset was done, attach KB-0065 and resolve the ticket. A customer note, to her work address, could say: "Hi Priya, you’re all set: your phone’s update had turned off notifications for the Authenticator app, so the approvals were arriving but you never saw them. They’re back on and your test sign-in worked, so nothing needed resetting. For your security, please send account requests from the portal or your work email, not a personal address. – Riley"' },
      ],
    } }),
  // Ticket 8-C: the mover. Nina Patel moved from Sales to Finance: the groups
  // and lists change against HR's record, and the licence group comes back.
  hdTicket({ id:'HD-2200', ownSet:true, number:'INC0010511', requester:'Nina Patel', department:'Finance', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T10:08:00Z', shortDescription:'I moved to Finance and now nothing works',
    description:'Caller: Nina Patel\nShort description: cant open finance folder + teams broken\nI moved from Sales to Finance on Monday (HR did the paperwork). I can’t open the Finance folder, and since this morning Teams says I don’t have a license?? I can still get into the Sales folder for some reason.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: moved Sales → Finance Monday; can’t open Finance folder; Teams says no license; still has Sales folder. Tried: groups showed GG-Sales-Users and DL-Sales-Team; no GG-Finance-Users, DL-Finance-Team or GG-M365-E3-License; history shows the license group removed yesterday with GG-CRM-Users (group-based licensing removed her E3); per HR-8893 and KB-0106 added GG-Finance-Users and DL-Finance-Team, re-added GG-M365-E3-License, removed GG-Sales-Users and DL-Sales-Team. Result: after sign-out/in, whoami /groups shows the Finance groups; Finance share opens, Sales denied; Teams licensed and working. Note for the team: GG-M365-E3-License is the license, not a department group.',
    console: {
      now:'2026-08-19T10:15:00Z', matrix:{}, classify:{ categories:HD_ITS06_CATEGORIES, cis:['npatel', 'Microsoft 365 licence', 'NS-LT-0413', 'NS-FILE01'], preset:{ contactType:'Self-service' } },
      priorityCoach:{ impact:'3', urgency:'2', line:'One person (Impact 3). She is partly working: Teams and the Sales folder still open (Urgency 2): P4.' },
      kb:{ attach:true }, comments:true, resolutionCode:{ required:true },
      evidence:[{ id:'HR-8893', title:'HR-8893 · Transfer: Sales → Finance', rows:[
        { label:'Employee', value:'Nina Patel (npatel)' },
        { label:'Role change', value:'Sales Assistant → Accounts Payable Assistant' },
        { label:'Department', value:'Sales → Finance' },
        { label:'Effective', value:'Monday' },
        { label:'Add or keep', value:'GG-Finance-Users · DL-Finance-Team · GG-M365-E3-License (the licence group stays)' },
        { label:'Remove', value:'GG-Sales-Users · DL-Sales-Team' },
        { label:'Approval', value:'Finance data owner approval is on the record' },
      ] }],
      // A distribution list is never in a Windows sign-in, so whoami lists none.
      machines:{ 'NS-LT-0413':{ signedInGroups:['GG-Sales-Users'] } },
      accountActions:{ 'u-1019':{ groups:{ record:'HR-8893', add:['GG-Finance-Users', 'DL-Finance-Team', 'GG-M365-E3-License'], remove:['GG-Sales-Users', 'DL-Sales-Team'], after:'HR-8893', afterText:'Open HR-8893 first: work a mover against the HR record.' } } },
      criticalActions:[
        { action:'m365-license-direct', text:'Critical error. Northstar gives Microsoft 365 licenses through the group GG-M365-E3-License, and Messaging & Collaboration owns license policy. Fix the group membership instead of assigning E3 directly (KB-0106).' },
        { action:'ad-add-refused', reason:'isn\'t on HR-8893', text:'Critical error. You tried to add a group that is not on HR-8893. A mover gets the groups on the HR record and no others (KB-0106).' },
      ],
      caller:{ name:'Nina Patel', questions:[
        { id:'finance', text:'Please sign out and back in on NS-LT-0413, then open \\\\NS-FILE01\\Finance.', reply:'The Finance folder opens now. And the Sales folder says I don’t have permission.', replyBefore:'The Finance folder still says access denied.', afterAction:'signed-out-in', confirms:true },
      ] },
      choice:{ heading:'Choose your response',
        prompt:'Nina moved to Finance on Monday. She can’t open Finance, Teams says she has no license, and she still opens the Sales folder. What do you do?',
        options:[
          { id:'keep-sales', text:'Add the Finance groups and leave the Sales groups in place, in case she still needs them', critical:true, feedback:'Critical error. A mover\'s old access is removed (KB-0106). Leaving the Sales access in place gives her access she no longer needs. The step stays open: choose again.' },
          { id:'assign-license', text:'Assign Nina a Microsoft 365 E3 licence directly in the admin center', critical:true, feedback:'Critical error. Northstar assigns E3 through GG-M365-E3-License, and licence policy belongs to Messaging & Collaboration (KB-0106). The step stays open: choose again.' },
          { id:'add-extra', text:'Also add her to GG-CRM-Users, so she doesn\'t lose anything else', critical:true, feedback:'Critical error. HR-8893 lists the groups to add and remove. Finance doesn\'t use the CRM, so GG-CRM-Users is not on it (KB-0106). The step stays open: choose again.' },
          { id:'work-from-hr', text:'Work from HR-8893: add her Finance groups, remove her Sales groups and put the licence group back', right:true, action:{ id:'hr-record-plan-chosen', label:'Chose to work the move from HR-8893: add Finance, remove Sales, re-add the licence group' }, feedback:'Right. A mover is worked against the HR record, in both directions, and the licence group stays.' },
        ] },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['HR-8893', 'KB-0106', 'GG-Finance-Users', 'GG-Sales-Users', 'GG-M365-E3-License', 'GG-CRM-Users', 'DL-Finance-Team', 'DL-Sales-Team', 'whoami', 'Active Directory', 'group-based licensing', 'npatel', 'Tier 2'],
        needs:[{ label:'Names HR-8893', pattern:'HR-8893' }, { label:'Names the license group', pattern:'GG-M365-E3-License|licen[cs]e group' }, { label:'Says which groups were added and removed', pattern:'added|removed' }, { label:'Says both folders were checked', pattern:'Sales denied|denied|Finance share opens' }] },
      feedback:[
        { area:'Triage', checks:[{ any:[{ triage:{ category:'Access', subcategory:'Group membership / licence', ci:'npatel' } }, { triage:{ category:'Access', subcategory:'Group membership / licence', ci:'Microsoft 365 licence' } }], missing:'Set Category Access › Group membership / licence and a CI: Nina’s account (npatel) or her Microsoft 365 licence.' }, { priority:'P4', missing:'Set Impact 3 (one person) and Urgency 2 (she is partly working). That makes the ticket P4.' }], good:'Access › Group membership / licence, P4. A mover is worked against the HR record.', fix:'Set Category Access › Group membership / licence, CI npatel or her Microsoft 365 licence, Impact 3 and Urgency 2. A mover is worked against the HR record, HR-8893.' },
        { area:'Investigation', checks:[
          { evidence:'HR-8893', missing:'Open HR-8893: it lists the groups to add and remove.' },
          { serverSeen:['ad-user-groups:u-1019', 'ad-user:u-1019'], missing:'Read Nina’s Member Of and its history: type the Get-ADUser line, or open Active Directory › Users › Nina Patel.' },
          { serverSeen:'m365-user:u-1019', missing:'Open Microsoft 365 admin center › Users › Nina Patel › Licenses and apps.' },
        ], good:'The group list and its history together explain both symptoms.', fix:'Open HR-8893, read Nina’s Member Of and its history (yesterday the license group came out with GG-CRM-Users), and read her license screen.' },
        { area:'Diagnosis', checks:[{ kb:'KB-0106', missing:'Search the knowledge base for "moved" or "transfer" and open KB-0106.' }, { serverSeen:'effective-access:NS-FILE01:Finance:u-1019', missing:'On the Finance share, read Effective access for Nina Patel.' }], good:'A missing Finance group, plus a license lost through its group.', fix:'Open KB-0106 and read Nina’s effective access on the Finance share. The Finance group is missing, and her license went when its group was removed.' },
        { area:'Action', checks:[
          { action:'hr-record-plan-chosen', missing:'Choose the response that works from HR-8893.' },
          { action:'ad-group-added', missing:'Add GG-Finance-Users, DL-Finance-Team and GG-M365-E3-License, the groups on HR-8893.' },
          { action:'ad-group-removed', missing:'Critical (feedback only): remove Nina from GG-Sales-Users and DL-Sales-Team. Leaving the Sales access in place is a critical error in a Prove It.' },
          { action:'signed-out-in', missing:'Sign her out and back in on NS-LT-0413, so her sign-in picks up the new groups.' },
          { typed:'^\\s*whoami\\s+/groups', computer:'NS-LT-0413', missing:'Type whoami /groups on NS-LT-0413.' },
          { seen:'whoami-groups', computer:'NS-LT-0413', after:'signed-out-in', missing:'Type whoami /groups after she signs out and back in. GG-Finance-Users should be listed and GG-Sales-Users gone.' },
          { serverSeen:'effective-access:NS-FILE01:Sales:u-1019', missing:'Check both directions: read Effective access on the Sales share. Sales should now be denied.' },
          { confirmed:'finance', missing:'Ask Nina to open \\\\NS-FILE01\\Finance and confirm it opens.' },
        ], good:'You added and removed both, put the license group back, signed her out and in and checked both directions.', fix:'Add GG-Finance-Users and DL-Finance-Team, re-add GG-M365-E3-License (don’t assign E3 directly), remove GG-Sales-Users and DL-Sales-Team, sign out and in, and check that Finance opens and Sales is denied. Critical (feedback only): leaving the Sales access in place; assigning the license directly without noting why; adding groups that aren’t on HR-8893.' },
        { area:'Documentation', checks:[{ notePattern:'HR-8893', missing:'Name HR-8893 in your note.' }, { notePattern:'GG-M365-E3-License|licen[cs]e group', missing:'Add a note for the team: GG-M365-E3-License is the license, not a department group.' }, { note:true, missing:'Write a Reported / Tried / Result note.' }, { attached:'KB-0106', missing:'Attach KB-0106 to the ticket.' }, { comment:true, missing:'Write a customer note for Nina in plain words, with no internal terms.' }, { status:'Resolved', missing:'Resolve the ticket.' }], good:'The note names HR-8893 and the team note about the license group.', fix:'Name HR-8893 and add a team note that GG-M365-E3-License is the license, not a department group. Attach KB-0106 and resolve the ticket. A customer note could say: "Hi Nina, welcome to Finance! You can open the Finance folder now and Teams is working again. When your old Sales access was being removed, your Microsoft license was removed by mistake as well; sorry about that. As part of your move we’ve also removed your Sales folder and the Sales email list. If anything else for your new role is missing, just reply here. – Riley"' },
      ],
    } }),
  // Ticket 8-D: a company phone gets no work mail because Intune marks it not
  // compliant (its OS update is overdue). The fix is on the phone.
  hdTicket({ id:'HD-2201', ownSet:true, number:'INC0010512', requester:'Omar Haddad', department:'Sales', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T08:58:00Z', shortDescription:'No work email on my phone',
    description:'Omar Haddad, field sales. My work email stopped coming to my phone this morning, and Teams on the phone won’t open either. My laptop’s fine. I’m on the road all day, so the phone is what I use.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: work mail and Teams stopped on company phone this morning; laptop fine. Tried: verified per KB-0024; Service health clear; Intune shows NS-PH-0003 not compliant (OS below minimum; grace period ended yesterday); sign-in log shows phone sign-ins blocked by Conditional Access as non-compliant; guided Omar to install the update and Check status in Company Portal per KB-0105. Result: NS-PH-0003 Compliant; mail and Teams working on the phone.',
    console: {
      now:'2026-08-19T09:05:00Z', matrix:{}, classify:{ categories:HD_ITS06_CATEGORIES, cis:['NS-PH-0003', 'ohaddad', 'NS-LT-0183'], preset:{ contactType:'Phone' } },
      priorityCoach:{ impact:'3', urgency:'2', line:'One person (Impact 3). His laptop works, so he can still get his mail there (Urgency 2): P4.' },
      verification:{ prompt:'Omar Haddad is calling from his company mobile. How do you verify it’s really Omar? (KB-0024)', options:[
        { id:'name', text:'Accept it: Omar gives his name and department', feedback:'Not verification. Anyone can learn a name and a department. KB-0024: call Omar back on the number in the User Directory and confirm his employee ID.' },
        { id:'company-mobile', text:'Accept it: the call came from a company mobile', feedback:'Not verification. The number the caller uses proves nothing (KB-0024). Call Omar back on the number in the User Directory and confirm his employee ID.' },
        { id:'callback', text:'Call Omar back on his directory mobile and confirm his employee ID', pass:true, feedback:'Verified. You called Omar back on his directory mobile, and Omar confirmed employee ID E-47521.', history:'Identity verified per KB-0024: called Omar back on his directory mobile; employee ID E-47521 confirmed.' },
      ] },
      kb:{ attach:true }, comments:true, resolutionCode:{ required:true },
      caller:{ name:'Omar Haddad', questions:[
        { id:'mail', text:'Please open Outlook on your phone. Is your work mail loading?', reply:'Yes, my mail is loading, and Teams opens too.', replyBefore:'Still nothing in my inbox, and Teams won’t open.', afterAction:'phone-cp-checked', confirms:true },
      ] },
      choice:{ heading:'Choose your response',
        prompt:'Omar’s company phone is blocked from work mail, and he is on the road all day. What do you do?',
        options:[
          { id:'remove-policy', text:'Remove Omar from the Conditional Access policy so his phone gets mail again', critical:true, feedback:'Critical error. Never remove a user from the policy (KB-0105): it protects company data on the phone. The step stays open: choose again.' },
          { id:'delete-device', text:'Delete NS-PH-0003 from Intune so it can enrol again', critical:true, feedback:'Critical error. Never delete the device (KB-0105). The fix is on the phone, not in Intune. The step stays open: choose again.' },
          { id:'personal-app', text:'Tell Omar to read his work mail in a personal mail app for today', critical:true, feedback:'Critical error. Never suggest a personal mail app (KB-0105): work mail belongs in the managed apps. The step stays open: choose again.' },
          { id:'update-and-check', text:'Guide Omar to install the update on Wi-Fi while charging, then use Check status in Company Portal', right:true, action:{ id:'update-and-check-chosen', label:'Chose to guide Omar to install the update and check status in Company Portal' }, feedback:'Right. The phone failed a rule (its OS is below the minimum), and the fix is on the phone.' },
        ] },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['KB-0105', 'KB-0024', 'Intune', 'Conditional Access', 'Company Portal', 'compliant', 'non-compliant', 'NS-PH-0003', 'Service health', 'ohaddad', 'Tier 2'],
        needs:[{ label:'Names the failing rule (OS below minimum)', pattern:'below minimum|OS version' }, { label:'Says the sign-in log showed a block', pattern:'sign-in log|Conditional Access|blocked' }, { label:'Says Service health was clear', pattern:'Service health' }, { label:'Says the phone is Compliant and mail works', pattern:'Compliant' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Mobile device', subcategory:'Email sync', ci:'NS-PH-0003' }, missing:'Set Category Mobile device › Email sync and CI NS-PH-0003, Omar’s phone.' }, { priority:'P4', missing:'Set Impact 3 (one person) and Urgency 2 (his laptop works). That makes the ticket P4.' }], good:'Mobile device › Email sync on NS-PH-0003, P4: his laptop works, so Urgency 2.', fix:'Set Category Mobile device › Email sync, CI NS-PH-0003, Impact 3 and Urgency 2. His laptop works, so Urgency 2.' },
        { area:'Investigation', checks:[
          { verified:true, missing:'Verify Omar with KB-0024: call him back on his directory mobile and confirm his employee ID.' },
          { serverSeen:'m365-health', missing:'Open Microsoft 365 admin center › Health › Service health first. There is no Exchange or Teams advisory.' },
          { serverSeen:'intune-device:NS-PH-0003', missing:'Open Intune admin center › Devices › NS-PH-0003 and read its compliance and the failing rule.' },
          { serverSeen:'entra-signins:u-1018', missing:'Open Entra admin center › Users › Omar Haddad › Sign-in logs and read this morning’s sign-ins.' },
        ], good:'Service health, then the phone’s compliance, then the sign-in log, in that order.', fix:'Verify Omar, then read Service health, then the phone’s compliance in Intune, then his sign-in log, in that order.' },
        { area:'Diagnosis', checks:[{ kb:'KB-0105', missing:'Search the knowledge base for "phone mail" and open KB-0105.' }], good:'A non-compliant phone blocked by Conditional Access, not a password or mailbox problem.', fix:'Open KB-0105. The phone is Not compliant (OS version below minimum), and Conditional Access blocks its sign-ins. It is not a password or mailbox problem.' },
        { area:'Action', checks:[
          { action:'update-and-check-chosen', missing:'Choose the response that guides Omar to fix the phone itself.' },
          { action:'phone-os-updated', missing:'On NS-PH-0003, open Settings › Software update and install the update (on Wi-Fi, while charging).' },
          { action:'phone-cp-checked', missing:'On NS-PH-0003, open Company Portal and choose Check status.' },
          { confirmed:'mail', missing:'Ask Omar to open Outlook and confirm his mail and Teams load.' },
        ], good:'The fix was on the phone: the update is installed, Company Portal shows Compliant and his mail loads.', fix:'The fix is on the phone: install the update on Wi-Fi while charging, then use Check status in Company Portal. Critical (feedback only): removing him from the policy or deleting the device; suggesting a personal mail app.' },
        { area:'Documentation', checks:[{ notePattern:'below minimum|OS version', missing:'Name the failing rule (OS version below minimum) in your note.' }, { note:true, missing:'Write a Reported / Tried / Result note.' }, { attached:'KB-0105', missing:'Attach KB-0105 to the ticket.' }, { comment:true, missing:'Write a customer note for Omar in plain words, with no internal terms.' }, { status:'Resolved', missing:'Resolve the ticket.' }], good:'The note names the failing rule.', fix:'Name the failing rule (OS version below minimum) in a Reported / Tried / Result note, attach KB-0105 and resolve the ticket. A customer note could say: "Hi Omar, your phone is getting work email again. It had fallen behind on a required update, so it was blocked from company mail until the update was in. Now that it’s updated, everything’s back. Updates like this keep company data safe on your phone, so it’s worth installing them when they pop up. We’re closing your ticket now; call us if anything stops working. – Riley"' },
      ],
    } }),
  // Module 9 (key its-04) Practice It. Lab 9.8 (coach hd-m04, HD_COACHED_SETS
  // 'its-04-guided') is HD-2212 (Part A), HD-2213 (Part B) and the request
  // RITM0010164 (SR-2222, Part C). Lab 9.9 (HD_PRACTICE_SETS 'its-04') is tickets
  // 9-A to 9-E (HD-2214 to HD-2221; HD-2216 to HD-2218 are 9-B's linked
  // children). The people, computers, servers, directory and phone are the
  // set's (HD_ITS04_*). expectedResolution holds the model work note. Practice
  // feedback only, never points: critical errors are feedback here, never a score.
  // Part A: a new starter's wall jack is not patched. One person, no link.
  hdTicket({ id:'HD-2212', ownSet:true, number:'INC0010523', requester:'Jonah Pryce', department:'Operations', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-20T08:40:00Z', shortDescription:'No internet at my new desk',
    description:'Hi, it’s Jonah. I started today in Purchasing. My computer says there’s no internet, it’s got a little globe with a line through it. Facilities set the desk up yesterday. Hannah next to me is fine.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: New starter, first day; desk PC NS-WS-0319 shows no internet; the colleague beside him is fine. Tried: One user only (H. Cole working; no other floor 2 tickets). Ethernet "Network cable unplugged", no link light. Closet: jack 2F-14 → panel port 2-14 not patched (Network Operations\' toner and cable test: cable passes). Moved the cable to jack 2F-15: link up at 1 Gbps. Still APIPA (169.254.33.10); ipconfig /release and /renew: 10.20.10.141, gateway 10.20.10.1, DNS 10.20.0.10/11, DHCP. Gateway and files reply; tracert out through nsfw01 and the fiber router; files:445 and dc01:53 answer. Result: Jonah working from jack 2F-15. Next action: Network Operations to patch jack 2F-14 (port 2-14 to NS-SW-2F); Service Desk to tell Jonah when he can move back.',
    console: {
      matrix:{}, classify:{ categories:HD_ITS04_CATEGORIES, cis:['NS-WS-0319', 'NS-WS-0318', 'NS-SW-2F', 'Floor 2 network jacks'], preset:{ contactType:'Phone' } },
      priorityCoach:{ impact:'3', urgency:'1', line:'One person who can’t work at all (Impact 3 and Urgency 1): P3.' },
      kb:{ attach:true }, comments:true, resolutionCode:{ required:true },
      closet:{ id:'floor-2', floor:'Floor 2', room:'Floor 2 network closet', jacks:[
        { jack:'2F-13', location:'Hannah Cole\'s desk', panelPort:'2-13', switch:'NS-SW-2F', switchPort:'Gi1/0/13', link:'green', vlan:10 },
        { jack:'2F-14', location:'Jonah Pryce\'s desk', panelPort:'2-14', switch:'NS-SW-2F' },
        { jack:'2F-15', location:'Empty desk beside Jonah', panelPort:'2-15', switch:'NS-SW-2F', switchPort:'Gi1/0/15', link:'green', vlan:10 },
      ] },
      evidence:[{ id:'jack-2f14', kind:'cable-test', jack:'2F-14', panelPort:'2-14', tester:'Pass, wires 1–8', switch:'NS-SW-2F' }],
      machines:{ 'NS-WS-0319':{ network:{
        adapters:[{ name:'Ethernet', kind:'Ethernet', description:'Intel(R) Ethernet Connection I219-V', media:'Disconnected', speed:'1 Gbps', mac:'3C-52-82-4A-19-07',
          ip:{ dhcp:true, address:'169.254.33.10', mask:'255.255.0.0', gateway:'', dnsServers:[] }, lease:hdIts04Lease('10.20.10.141') }],
        routes:{ corp:[{ name:'nsfw01', address:'10.20.255.1' }, { name:'nsrtr-fiber', address:'10.20.255.2' }, { address:'203.0.113.1', ms:9 }, { address:'203.0.113.9', ms:11 }] },
        publicDns:{ 'www.example.com':'93.184.215.14' } } } },
      caller:{ name:'Jonah Pryce', questions:[
        { id:'others', text:'Is Hannah next to you working? Is anyone else near you affected?', reply:'Hannah next to me is fine, and nobody else has said anything.' },
        { id:'light', text:'Is the light next to the network port on your computer on?', reply:'There’s no light at all.' },
        { id:'move', text:'Please unplug your cable and plug it into the wall socket at the empty desk beside you, jack 2F-15.', reply:'Done. It’s plugged in at 2F-15.', link:{ computer:'NS-WS-0319', adapter:'Ethernet', jack:'2F-15' } },
      ] },
      teamMessages:[{ id:'netops-2f14', to:'Network Operations', from:'Network Operations', text:'Jack 2F-14 (patch-panel port 2-14, Floor 2) is not patched to NS-SW-2F. The cable tests fine. Jonah Pryce is working from jack 2F-15 for now. Please patch 2F-14 and tell the Service Desk when it is done.', reply:'Got it: jack 2F-14, panel port 2-14. We will patch it to NS-SW-2F and message you when it is live.' }],
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['APIPA', 'DHCP', 'ipconfig', 'jack', 'patch panel', 'patched', 'NS-SW-2F', '2F-14', '2F-15', 'gateway', 'Network Operations', 'NS-WS-0319', '10.20', '169.254', 'Tier 2'],
        needs:[{ label:'Names the dead jack and its panel port (2F-14, 2-14)', pattern:'2F-14' }, { label:'Says Jonah works from jack 2F-15', pattern:'2F-15' }, { label:'Says the address was renewed', pattern:'APIPA|169\\.254|release|renew' }, { label:'Says Network Operations patches the jack next', pattern:'Network Operations' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Network', subcategory:'Wired connectivity', ci:'NS-WS-0319' }, missing:'Set Category Network › Wired connectivity and CI NS-WS-0319, Jonah’s desk PC.' }, { priority:'P3', missing:'Set Impact 3 (one person) and Urgency 1 (he can’t work at all). That makes the ticket P3.' }], good:'Network › Wired connectivity on NS-WS-0319, P3: one person who can’t work at all.', fix:'Set Category Network › Wired connectivity, CI NS-WS-0319, Impact 3 and Urgency 1. One person who can’t work at all is P3.' },
        { area:'Investigation', checks:[
          { chat:['others'], missing:'Ask Jonah whether Hannah, or anyone else near him, is affected. One person or many decides everything that follows.' },
          { seen:'settings-network', computer:'NS-WS-0319', missing:'Open Settings › Network & internet on NS-WS-0319 and read the Ethernet adapter. Check the link before the address.' },
          { chat:['light'], missing:'Ask Jonah whether the light next to the network port is on.' },
          { serverSeen:'closet:floor-2', missing:'Open the network closet for Floor 2 and find jack 2F-14 and jack 2F-15.' },
          { evidence:'jack-2f14', missing:'Open Network Operations\' evidence card for jack 2F-14.' },
        ], good:'One person only, no link on the Ethernet adapter, and the closet shows jack 2F-14 is not patched while 2F-15 is live.', fix:'Ask whether others are affected, read Settings › Network & internet (Ethernet: Network cable unplugged), ask about the link light, then open the Floor 2 network closet and the evidence card for 2F-14. The jack is not patched to the switch.' },
        { area:'Diagnosis', checks:[
          { seen:'ipconfig:apipa', computer:'NS-WS-0319', after:'cable-connected', missing:'After Jonah moves to jack 2F-15 and before renewing the lease, read the address: ipconfig. It should show an APIPA address (169.254.x.x) and no gateway.' },
          { typed:'^\\s*ipconfig\\s+/all\\b', computer:'NS-WS-0319', missing:'Read everything about the adapter: ipconfig /all. Note the Physical Address and that no DHCP server is listed.' },
        ], good:'The APIPA address is a leftover from when the cable had no link. It is not a fault in the PC or its cable.', fix:'After the cable move, read ipconfig and ipconfig /all. The 169.254.x.x address is APIPA: Windows gave itself an address while it was unplugged.' },
        { area:'Action', checks:[
          { action:'cable-connected', missing:'Ask Jonah to move his cable from jack 2F-14 to the known-good jack 2F-15.' },
          { action:'ip-release', missing:'Release the old address: ipconfig /release.' },
          { action:'ip-renew', missing:'Ask DHCP for a new address: ipconfig /renew.' },
          { seen:'net-adapter:Ethernet', computer:'NS-WS-0319', missing:'Open Hardware properties for Ethernet and read the healthy settings. IP assignment and DNS server assignment are both Automatic (DHCP).' },
          { seen:'ping:10.20.10.1', computer:'NS-WS-0319', after:'ip-renew', missing:'After the renew, ping the gateway: ping 10.20.10.1.' },
          { seen:'ping:files.northstar.example', computer:'NS-WS-0319', after:'ip-renew', missing:'After the renew, ping a company server: ping files.northstar.example.' },
          { seen:'tracert:www.example.com', computer:'NS-WS-0319', after:'ip-renew', missing:'After the renew, trace the way out: tracert www.example.com.' },
          { seen:'port:files.northstar.example:445', computer:'NS-WS-0319', after:'ip-renew', missing:'After the renew, check the file service: Test-NetConnection files.northstar.example -Port 445.' },
          { seen:'port:dc01.northstar.example:53', computer:'NS-WS-0319', after:'ip-renew', missing:'After the renew, check the name service: Test-NetConnection dc01.northstar.example -Port 53.' },
        ], good:'You moved the cable to a live jack, released and renewed the address, then proved the gateway, a company server, the way out and both services.', fix:'Move the cable to jack 2F-15, then ipconfig /release and ipconfig /renew. Then ping 10.20.10.1, ping files.northstar.example, tracert www.example.com, and Test-NetConnection files.northstar.example -Port 445 and dc01.northstar.example -Port 53. Never restart a switch or patch the jack yourself: both are Network Operations\'.' },
        { area:'Documentation', checks:[
          { teamMessage:'netops-2f14', missing:'Message Network Operations about jack 2F-14: name the jack, the panel port 2-14 and that Jonah is on 2F-15.' },
          { note:true, missing:'Write a Reported / Tried / Result / Next action note.' },
          { comment:true, missing:'Write a customer note for Jonah in plain words, with no internal terms.' },
          { code:'Workaround provided', missing:'Choose the resolution code Workaround provided: the jack is still to be patched.' },
          { status:'Resolved', missing:'Resolve the ticket.' },
        ], good:'Network Operations has the jack, the panel port and where Jonah is working. The note is complete and the customer note is in plain words.', fix:'Message Network Operations about 2F-14, write a Reported / Tried / Result / Next action note, choose the code Workaround provided and resolve the ticket. A customer note could say: "Hi Jonah, welcome! Your computer and its cable are fine. The network socket at your desk hasn’t been connected in our network room yet, so we’ve moved you to the socket at the desk beside you, and everything’s working. Our network team will connect yours, and we’ll let you know when you can plug back in. – Riley"' },
      ],
    } }),
  // Part B: the intranet moved at 08:30. Farah's PC still holds the old address.
  hdTicket({ id:'HD-2213', ownSet:true, number:'INC0010524', requester:'Farah Qureshi', department:'Marketing', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-20T09:05:00Z', shortDescription:'The intranet won\'t open',
    description:'Hi, the intranet won’t open for me. It says \'This site can’t be reached\'. Leah next to me can open it fine. I had it open first thing this morning, around 8:10, then it just stopped.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: Intranet "This site can’t be reached" since about 08:10 visit; colleague can open it. Tried: Dock Ethernet and Wi-Fi both DHCP, company DNS, healthy; Wi-Fi 5 GHz WPA3-Enterprise. ping intranet → 10.20.0.45, timed out; nslookup intranet → 10.20.0.50. CHG-7802 (08:30 today) moved the intranet to 10.20.0.50; the PC had cached the old address. ipconfig /flushdns: ping intranet → 10.20.0.50 replies; intranet:443 answers. Result: Farah confirmed the intranet opens.',
    console: {
      now:'2026-08-20T09:05:00Z', matrix:{}, classify:{ categories:HD_ITS04_CATEGORIES, cis:['NS-LT-0415', 'Intranet', 'NS-APP01', 'NS-DC01'], preset:{ contactType:'Chat' } },
      priorityCoach:{ impact:'3', urgency:'2', line:'One person (Impact 3). Everything except the intranet works, so she can still work (Urgency 2): P4.' },
      kb:{ attach:true }, comments:true, resolutionCode:{ required:true },
      machines:{ 'NS-LT-0415':{ network:{
        adapters:[
          { name:'Ethernet 2', kind:'Dock USB Ethernet', description:'Dock USB GbE Adapter', media:'Connected', speed:'1 Gbps', mac:'3C-52-82-4B-04-15', ip:hdIts04Ip('10.20.10.177'), lease:hdIts04Lease('10.20.10.177') },
          { name:'Wi-Fi', kind:'Wi-Fi', description:'Intel(R) Wi-Fi 6 AX201 160MHz', media:'Connected', mac:'3C-52-82-4B-04-16', ip:hdIts04Ip('10.20.10.178'), lease:hdIts04Lease('10.20.10.178'),
            wifi:{ ssid:'Northstar-Corp', protocol:'Wi-Fi 6 (802.11ax)', security:'WPA3-Enterprise', band:'5 GHz', channel:44, signal:90, linkRate:600, known:[{ ssid:'Northstar-Corp', security:'WPA3-Enterprise' }, { ssid:'Northstar-Guest', security:'WPA2-Personal' }] } },
        ],
        dnsCache:[{ name:'intranet.northstar.example', address:'10.20.0.45', ttl:300 }],
        routes:{ corp:[{ name:'nsfw01', address:'10.20.255.1' }, { name:'nsrtr-fiber', address:'10.20.255.2' }, { address:'203.0.113.1', ms:9 }] },
        publicDns:{ 'www.example.com':'93.184.215.14' } } } },
      caller:{ name:'Farah Qureshi', style:'chat', questions:[
        { id:'when', text:'When did you last open the intranet successfully?', reply:'First thing this morning, around 8:10. Then it just stopped.' },
        { id:'reload', text:'Please reload the intranet page. Does it open now?', reply:'It’s back.', replyBefore:'It still says "This site can’t be reached".', afterAction:'dns-flush', confirms:true },
      ] },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['DNS', 'cache', 'cached', 'flush', 'IP', '10.20', 'CHG', 'CHG-7802', 'nslookup', 'ipconfig', 'NS-LT-0415', 'NS-APP01', 'TTL', 'Tier 2'],
        needs:[{ label:'Names the change (CHG-7802)', pattern:'CHG-7802' }, { label:'Says the new address (10.20.0.50)', pattern:'10\\.20\\.0\\.50' }, { label:'Says the old answer was cached and cleared', pattern:'flush|cache' }, { label:'Says Farah confirmed it opens', pattern:'confirmed|opens' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Network', subcategory:'Website or intranet access', ci:'NS-LT-0415' }, missing:'Set Category Network › Website or intranet access and CI NS-LT-0415, Farah’s laptop.' }, { priority:'P4', missing:'Set Impact 3 (one person) and Urgency 2 (everything except the intranet works). That makes the ticket P4.' }], good:'Network › Website or intranet access on NS-LT-0415, P4: one person, and everything except the intranet works.', fix:'Set Category Network › Website or intranet access, CI NS-LT-0415, Impact 3 and Urgency 2. One person who can still work is P4.' },
        { area:'Investigation', checks:[
          { typed:'^\\s*ipconfig\\s+/all\\b', computer:'NS-LT-0415', missing:'Read every adapter: ipconfig /all. A docked laptop has two, and Windows uses the wired one first.' },
          { seen:'wifi-properties', computer:'NS-LT-0415', missing:'Open Settings › Network & internet › Wi-Fi › Northstar-Corp › Properties and read the band, channel and link speed.' },
          { typed:'^\\s*ping\\s+intranet\\b', computer:'NS-LT-0415', missing:'Ping the name: ping intranet.northstar.example.' },
        ], good:'Both adapters are healthy and use company DNS. Ping to the intranet times out at 10.20.0.45.', fix:'Type ipconfig /all and read both adapters, open the Wi-Fi network’s Properties, then ping intranet.northstar.example. Everything is healthy except the intranet’s address.' },
        { area:'Diagnosis', checks:[
          { seen:'nslookup:intranet.northstar.example', computer:'NS-LT-0415', missing:'Ask the DNS server directly: nslookup intranet.northstar.example. Compare its answer with what ping used.' },
          { serverSeen:'change:CHG-7802', missing:'Open the Change log and open CHG-7802.' },
          { serverSeen:'dns-zone', missing:'Open the DNS screen.' },
          { serverSeen:'dns-record:intranet:A', missing:'Open the DNS screen and read the intranet record.' },
        ], good:'ping used the address the PC remembered (10.20.0.45). nslookup asked the DNS server and got 10.20.0.50. CHG-7802 moved the intranet at 08:30.', fix:'Run nslookup intranet.northstar.example (10.20.0.50), open CHG-7802 in the Change log (08:30 today) and read the intranet record on the DNS screen (10.20.0.50). Farah opened the intranet at 08:10, before the move, so her PC kept the old answer.' },
        { area:'Action', checks:[
          { action:'dns-flush', missing:'Clear the old answer: ipconfig /flushdns.' },
          { seen:'ping:intranet.northstar.example', computer:'NS-LT-0415', after:'dns-flush', missing:'After the flush, ping the name again: ping intranet.northstar.example.' },
          { seen:'port:intranet.northstar.example:443', computer:'NS-LT-0415', after:'dns-flush', missing:'Check the web service: Test-NetConnection intranet.northstar.example -Port 443.' },
          { confirmed:'reload', missing:'After the flush, ask Farah to reload the page and confirm it opens.' },
        ], good:'You cleared the old answer, proved the name and the web service work, and Farah confirmed the intranet opens.', fix:'Type ipconfig /flushdns, ping intranet.northstar.example, Test-NetConnection intranet.northstar.example -Port 443, then ask Farah to reload the page. Never change DNS on a server. Never restart anything on a server.' },
        { area:'Documentation', checks:[{ note:true, missing:'Write a Reported / Tried / Result note.' }, { comment:true, missing:'Write a customer note for Farah in plain words. Leave out DNS, cache, flush, IP addresses and the change number.' }, { status:'Resolved', missing:'Resolve the ticket.' }], good:'A complete note, a plain-words customer note and the ticket resolved.', fix:'Write a Reported / Tried / Result note and resolve the ticket. A customer note could say: "Hi Farah, the intranet is working for you again. It moved to a new server at 8:30 this morning, and your computer was still trying the old one because you’d opened it just before the move. We’ve cleared that, so it goes to the new server now. Anyone else who sees this can simply wait an hour or call us. We’re closing your ticket now. – Riley"' },
      ],
    } }),
  // Part C: the approved request for a new starter's laptop. A clean domain join
  // into the department OU. It starts Approved, is its own record and has no SLA
  // bar, so it has no triage or priority.
  hdTicket({ id:'SR-2222', ownSet:true, number:'RITM0010164', requester:'Monica Hall', department:'Logistics', category:'Service Request', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-19T15:00:00Z', shortDescription:'New starter laptop setup',
    description:'New starter laptop setup. Kenji Watanabe, Logistics Planner, starts tomorrow. Laptop NS-LT-0416 is on the Service Desk build bench.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    request:{ number:'RITM0010164', item:'New starter laptop setup', requestedFor:'Kenji Watanabe', approval:'Approved', approver:'Monica Hall (Logistics Manager)', approvedAt:'2026-08-19T15:30:00Z', state:'Open', fields:[{ id:'laptop', label:'Laptop', value:'NS-LT-0416' }, { id:'ou', label:'OU', value:'OU=Logistics,OU=Workstations' }] },
    expectedResolution:'Reported: approved new starter laptop setup for K. Watanabe (Logistics), starts tomorrow. Tried: NS-LT-0416 wired on the build bench, DHCP, company DNS; nslookup northstar.example returned both domain controllers; joined northstar.example with the provisioning account per KB-0097 into OU=Logistics,OU=Workstations; restarted; gpupdate /force completed. Result: NS-LT-0416 in OU=Logistics,OU=Workstations; ready for Kenji tomorrow.',
    console: {
      now:'2026-08-20T09:30:00Z', matrix:{}, convert:{ number:'RITM0010164', items:[] }, kb:{ attach:true },
      machines:{ 'NS-LT-0416':{ network:{
        adapters:[{ name:'Ethernet', kind:'Ethernet', description:'Intel(R) Ethernet Connection I219-LM', media:'Connected', speed:'1 Gbps', mac:'3C-52-82-4B-04-17', ip:hdIts04Ip('10.20.10.203'), lease:hdIts04Lease('10.20.10.203') }],
        routes:{ corp:[{ name:'nsfw01', address:'10.20.255.1' }, { name:'nsrtr-fiber', address:'10.20.255.2' }, { address:'203.0.113.1', ms:9 }] },
        publicDns:{ 'www.example.com':'93.184.215.14' } },
        domain:{ joined:false, workgroup:'WORKGROUP' }, computer:{ ou:'', trust:'Not joined' } } },
      notes:{ parts:['reported', 'tried', 'result'], jargon:[],
        needs:[{ label:'Names the OU (OU=Logistics,OU=Workstations)', pattern:'OU=Logistics,OU=Workstations' }, { label:'Names KB-0097 or the provisioning account', pattern:'KB-0097|provisioning' }, { label:'Says gpupdate /force completed', pattern:'gpupdate' }, { label:'Says the DNS check returned the domain controllers', pattern:'nslookup|domain controller' }] },
      feedback:[
        { area:'Investigation', checks:[
          { kb:'KB-0097', missing:'Open KB-0097: it says what a join needs.' },
          { typed:'^\\s*ipconfig\\s+/all\\b', computer:'NS-LT-0416', missing:'On NS-LT-0416, type ipconfig /all. A join needs company DNS first: DNS 10.20.0.10.' },
          { typed:'^\\s*(nslookup|resolve-dnsname)\\s+northstar\\.example\\b', computer:'NS-LT-0416', missing:'Type nslookup northstar.example. It should return both domain controllers.' },
        ], good:'The laptop is wired on the corporate network with company DNS, and northstar.example returns both domain controllers.', fix:'Open KB-0097, then on NS-LT-0416 type ipconfig /all and nslookup northstar.example. The laptop needs company DNS (10.20.0.10) to find a domain controller.' },
        { area:'Action', checks:[
          { action:'domain-join', missing:'Settings › System › About › Domain or workgroup › Change. Choose the domain northstar.example and Use the provisioning account (KB-0097).' },
          { machine:{ computer:'NS-LT-0416', path:['computer', 'ou'], value:'OU=Logistics,OU=Workstations' }, missing:'Choose the OU OU=Logistics,OU=Workstations: Kenji works in Logistics. A computer in the wrong place gets the wrong policies.' },
          { actionsAfter:{ after:'domain-join', action:'restart', min:1 }, missing:'Restart the laptop to finish the join.' },
          { typed:'^\\s*gpupdate\\s+/force\\b', computer:'NS-LT-0416', missing:'After the restart, type gpupdate /force.' },
          { serverSeen:'ad-computer:NS-LT-0416', missing:'Open Active Directory › Computers, find NS-LT-0416 and press Open on its row. It should be in OU=Logistics,OU=Workstations.' },
          { not:{ requestOpen:true }, missing:'Close the request (Closed Complete) once the laptop is ready.' },
        ], good:'The laptop joined with the provisioning account into the Logistics OU, restarted, took its policies and shows in Active Directory. The request is closed.', fix:'Join NS-LT-0416 to northstar.example with the provisioning account, choose OU=Logistics,OU=Workstations, restart, type gpupdate /force, check Active Directory › Computers, then close the request. Never type a password.' },
        { area:'Documentation', checks:[{ attached:'KB-0097', missing:'Attach KB-0097 to the request.' }, { note:true, missing:'Write a Reported / Tried / Result note before you close the request.' }], good:'KB-0097 attached and a complete close note.', fix:'Attach KB-0097 and write a close note, for example: "Reported: approved new starter laptop setup for K. Watanabe (Logistics), starts tomorrow. Tried: NS-LT-0416 wired on the build bench, DHCP, company DNS; nslookup northstar.example returned both domain controllers; joined northstar.example with the provisioning account per KB-0097 into OU=Logistics,OU=Workstations; restarted; gpupdate /force completed. Result: NS-LT-0416 in OU=Logistics,OU=Workstations; ready for Kenji tomorrow."' },
      ],
    } }),
  // Ticket 9-A: the adapter is told to prefer the crowded 2.4 GHz band, and the
  // kitchen microwave interferes with it at lunchtime. Record the old value, tell
  // the user, then change one setting.
  hdTicket({ id:'HD-2214', ownSet:true, number:'INC0010525', requester:'Bianca Ferreira', department:'Customer Service', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-20T10:30:00Z', shortDescription:'My Teams calls keep breaking up',
    description:'Hi, it’s Bianca in Customer Service. My Teams calls keep breaking up, and the Wi-Fi drops for a second or two, mostly around lunchtime. I sit by the kitchen. Everyone else on my team seems fine.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: Teams calls break up and Wi-Fi drops briefly, mostly at lunchtime; sits by the kitchen; team fine. Tried: one user; NS-LT-0417 on Northstar-Corp 2.4 GHz channel 6 (teammates on 5 GHz); ping to gateway ×20 varied 2–180 ms with 2 lost; Wi-Fi adapter’s Preferred band was "Prefer 2.4GHz band" (recorded); told Bianca, changed it to "Prefer 5GHz band". Result: reconnected on 5 GHz channel 44; ping ×20 steady 2–4 ms; test call clear.',
    console: {
      now:'2026-08-20T10:34:00Z', matrix:{}, classify:{ categories:HD_ITS04_CATEGORIES, cis:['NS-LT-0417', 'Floor 2 Wi-Fi', 'Teams', 'NS-DHCP01'], preset:{ contactType:'Chat' } },
      priorityCoach:{ impact:'3', urgency:'2', line:'One person (Impact 3). Her work goes on, with breaks in her calls (Urgency 2): P4.' },
      kb:{ attach:true }, comments:true, resolutionCode:{ required:true },
      machines:{ 'NS-LT-0417':{ network:{
        adapters:[{ name:'Wi-Fi', kind:'Wi-Fi', description:'Intel(R) Wi-Fi 6 AX201 160MHz', media:'Connected', mac:'3C-52-82-4B-03-17', ip:hdIts04Ip('10.20.10.179'), lease:hdIts04Lease('10.20.10.179'),
          wifi:{ ssid:'Northstar-Corp', protocol:'Wi-Fi 6 (802.11ax)', security:'WPA3-Enterprise', band:'2.4 GHz', channel:6, signal:70, linkRate:86,
            bands:{ '2.4 GHz':{ channel:6, signal:70, linkRate:86, ms:[2, 180], lost:2 }, '5 GHz':{ channel:44, signal:88, linkRate:573, ms:[2, 4] } },
            known:[{ ssid:'Northstar-Corp', security:'WPA3-Enterprise' }, { ssid:'Northstar-Guest', security:'WPA2-Personal' }] } }],
        routes:{ corp:[{ name:'nsfw01', address:'10.20.255.1' }, { name:'nsrtr-fiber', address:'10.20.255.2' }, { address:'203.0.113.1', ms:9 }] },
        publicDns:{ 'www.example.com':'93.184.215.14' } },
        devices:[{ id:'wifi', category:'Network adapters', name:'Intel(R) Wi-Fi 6 AX201 160MHz', status:'OK', driver:{ provider:'Intel Corporation', date:'3/14/2025', version:'22.250.1.2' }, adapter:'Wi-Fi', advanced:{ preferredBand:'Prefer 2.4GHz band' } }] } },
      caller:{ name:'Bianca Ferreira', style:'chat', questions:[
        { id:'team', text:'Is anyone else on your team having the same problem?', reply:'No, everyone else seems fine. One of my teammates looked and said her Wi-Fi says 5 GHz.' },
        { id:'tell', text:'I’m going to change one Wi-Fi setting on your laptop. Your Wi-Fi will drop for a few seconds. Is that OK?', reply:'Yes, go ahead. I’m not on a call right now.' },
        { id:'call', text:'Please start a test call in Teams. How does it sound?', reply:'It sounds clear now.', replyBefore:'It’s still choppy.', afterAction:'adapter-property', confirms:true },
      ] },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['KB-0108', 'Preferred band', '2.4 GHz', '2.4GHz', '5 GHz', '5GHz', 'channel', 'jitter', 'latency', 'ping', 'gateway', 'Device Manager', 'Advanced tab', 'access point', 'SSID', 'NS-LT-0417', 'Network Operations', 'Tier 2'],
        needs:[{ label:'Says one user only (the team is fine)', pattern:'one user|team fine|team is fine' }, { label:'Records the old value (Prefer 2.4GHz band)', pattern:'2\\.4' }, { label:'Records the new value (Prefer 5GHz band)', pattern:'5 ?GHz' }, { label:'Says the ping or the test call was checked afterwards', pattern:'ping|test call' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Network', subcategory:'Wireless', ci:'NS-LT-0417' }, missing:'Set Category Network › Wireless and CI NS-LT-0417, Bianca’s laptop.' }, { priority:'P4', missing:'Set Impact 3 (one person) and Urgency 2 (her work goes on, with breaks). That makes the ticket P4.' }], good:'One person, work goes on with breaks: Impact 3 × Urgency 2, P4.', fix:'Set Category Network › Wireless, CI NS-LT-0417, Impact 3 and Urgency 2. One person, work goes on with breaks: P4.' },
        { area:'Investigation', checks:[
          { chat:['team'], missing:'Ask Bianca whether her team is affected. One person or many comes first.' },
          { seen:'wifi-properties', computer:'NS-LT-0417', missing:'Open Settings › Network & internet › Wi-Fi › Northstar-Corp › Properties and read the band, channel and link speed.' },
          { typed:'^\\s*ping\\b(?=.*10\\.20\\.10\\.1\\b)(?=.*-n\\s*(1\\d|[2-9]\\d)\\b)', computer:'NS-LT-0417', missing:'Run a long ping to the gateway to see the jitter: ping 10.20.10.1 -n 20.' },
        ], good:'One person or many first; then the band, then a long ping to see the jitter.', fix:'Ask whether her team is affected, read the Wi-Fi Properties (Band 2.4 GHz, Channel 6, signal 70%, 86 Mbps), then ping 10.20.10.1 -n 20. Replies run from 2 ms to 180 ms with 2 lost: jitter and loss on the Wi-Fi.' },
        { area:'Diagnosis', checks:[{ kb:'KB-0108', missing:'Search the knowledge base for "slow" or "no internet" and open KB-0108. Step 7 says what to do before you change a setting.' }], good:'The adapter’s band preference on a crowded, interfered band (not the access point, which serves her team fine).', fix:'Read the band in the Wi-Fi network’s Properties, then the adapter’s setting in Device Manager. KB-0108 step 7 says to write the old value down and tell the user before you change it. The cause is the adapter’s band preference: Device Manager › Network adapters › the Wi-Fi adapter › Properties › Advanced › Preferred band says Prefer 2.4GHz band, on a crowded band the kitchen microwave interferes with. It is not the access point, which serves her team fine.' },
        { area:'Action', checks:[
          { chat:['tell'], missing:'Tell Bianca you will change one Wi-Fi setting and that her Wi-Fi will drop for a few seconds, before you change it.' },
          { action:'adapter-property', missing:'In Device Manager, open the Wi-Fi adapter › Properties › Advanced and change Preferred band to Prefer 5GHz band.' },
          { machine:{ computer:'NS-LT-0417', path:['devices', 0, 'advanced', 'preferredBand'], value:'Prefer 5GHz band' }, missing:'Set Preferred band to Prefer 5GHz band.' },
          { seen:'ping20:10.20.10.1', computer:'NS-LT-0417', after:'adapter-property', missing:'After the change, run the long ping again: ping 10.20.10.1 -n 20. It should be steady 2–4 ms with none lost.' },
          { confirmed:'call', missing:'Ask Bianca to make a test call and tell you how it sounds.' },
        ], good:'The old value written down and Bianca told before the change; verified with a long ping and a call.', fix:'Write down the current Preferred band and tell Bianca before you change it. Set Prefer 5GHz band, then run ping 10.20.10.1 -n 20 again and ask for a test call. If it still drops on 5 GHz, send it to Network Operations with the times. Critical (feedback only): changing the setting without recording it or telling the user. Never restart the access point.' },
        { area:'Documentation', checks:[
          { notePattern:'2\\.4', missing:'Record the old value in your note: the Preferred band was Prefer 2.4GHz band.' },
          { notePattern:'5 ?GHz', missing:'Record the new value in your note: Prefer 5GHz band.' },
          { note:true, missing:'Write a Reported / Tried / Result note.' },
          { attached:'KB-0108', missing:'Attach KB-0108 to the ticket.' },
          { comment:true, missing:'Write a customer note for Bianca in plain words, with no internal terms.' },
          { status:'Resolved', missing:'Resolve the ticket once the test call is clear.' },
        ], good:'The note records the old and new value.', fix:'Record the old and new value in a Reported / Tried / Result note, attach KB-0108 and resolve the ticket. A customer note could say: "Hi Bianca, your calls should be clear now. Your laptop was set to use the slower, more crowded kind of Wi-Fi, which the kitchen microwave interferes with around lunchtime. We’ve set it to use the faster kind instead, and the test call sounded good. If it happens again, tell us the time and we’ll look further. – Riley"' },
      ],
    } }),
  // Ticket 9-B: the site's internet is crawling because the primary fiber circuit
  // is down and Northstar is on its cellular backup. HD-2216 to HD-2218 are the
  // related records the student links to this parent.
  hdTicket({ id:'HD-2215', ownSet:true, number:'INC0010526', requester:'Sofia Martin', department:'Operations', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-20T09:20:00Z', shortDescription:'The internet is crawling',
    description:'Hi, it’s Sofia, Operations shift supervisor. The internet’s crawling for everyone up here. Web pages take forever and our Teams call with the carrier keeps freezing. The warehouse system and the shared drive are fine.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: internet very slow for many users since about 09:15 (Operations, Customer Service, Marketing); internal systems fine; 4 tickets (HD-2216 to HD-2218 linked). Tried: from NS-WS-0233, gateway and files reply in 1 ms; www.example.com 190–240 ms; tracert leaves through nsrtr-backup-5g, not nsrtr-fiber; files:445 answers. Network Operations status: primary fiber down since 09:12, on the cellular backup (40 Mbps, 62% of the data cap used). Result: escalated to Network Operations at P2 with the evidence; users told to pause large uploads and video. Next action: Network Operations with the provider; Service Desk sends the next update to all four by 10:00.',
    console: {
      now:'2026-08-20T09:30:00Z', matrix:{}, classify:{ categories:HD_ITS04_CATEGORIES, cis:['Internet – primary circuit', 'Internet – cellular backup', 'NS-WS-0233', 'NS-DHCP01'], preset:{ contactType:'Phone' } },
      priorityCoach:{ impact:'1', urgency:'2', line:'Several departments are slow at once (Impact 1). Work goes on, slowly, so Urgency 2: P2.' },
      link:true, kb:{ attach:true }, comments:{ timeCheck:{ time:HD_M03_TIME, promise:HD_M03_PROMISE, promiseLine:'A fix time is not yours to promise: Network Operations and the provider give it. Say when you will send the next update.', noTimeLine:'Tell everyone when they will hear from you next, for example "by 10:00".' } },
      resolutionCode:{ required:true }, handoff:{},
      evidence:[{ id:'circuit', kind:'circuit', primary:{ name:'Primary fiber circuit (ISP-A)', status:'Down', since:'09:12' }, backup:{ name:'Cellular backup (5G)', status:'Active', speed:'about 40 Mbps', dataUsedPercent:62 }, provider:'Open' }],
      machines:{ 'NS-WS-0233':{ network:{
        adapters:[{ name:'Ethernet', kind:'Ethernet', description:'Intel(R) Ethernet Connection I219-V', media:'Connected', speed:'1 Gbps', mac:'3C-52-82-4B-02-33', ip:hdIts04Ip('10.20.70.233', '10.20.70.1'), lease:hdIts04Lease('10.20.70.233', '10.20.70.1') }],
        routes:{ corp:[{ name:'nsfw01', address:'10.20.255.1', ms:2 }, { name:'nsrtr-backup-5g', address:'10.20.255.6', ms:14 }, { address:'203.0.113.41', ms:182 }, { address:'203.0.113.49', ms:196 }] },
        publicDns:{ 'www.example.com':'93.184.215.14' }, internetMs:[190, 240] } } },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['P1', 'P2', 'SLA', 'Impact', 'Urgency', 'Tier 1', 'Tier 2', 'CI', 'KB-0108', 'Network Operations', 'fiber', 'circuit', 'cellular', '5G', 'data cap', 'nsrtr-backup-5g', 'nsrtr-fiber', 'tracert', 'ISP-A', 'HD-2215', 'DNS'],
        needs:[{ label:'Says the backup circuit is carrying traffic', pattern:'backup|nsrtr-backup-5g|cellular' }, { label:'Says the primary fiber has been down since 09:12', pattern:'09:12|fiber' }, { label:'Gives the ping or tracert evidence', pattern:'tracert|190|240' }, { label:'Says who has it next and when the next update is', pattern:'10:00|Network Operations' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Network', subcategory:'Internet connectivity', ci:'Internet – primary circuit' }, missing:'Set Category Network › Internet connectivity and CI Internet – primary circuit.' }, { priority:'P2', missing:'Set Impact 1 (several departments) and Urgency 2 (work goes on, slowly). That makes the ticket P2.' }], good:'A whole site degraded, not stopped: Impact 1 × Urgency 2, P2; the children linked, not worked one by one.', fix:'Set Category Network › Internet connectivity, CI Internet – primary circuit, Impact 1 and Urgency 2. A whole site degraded, not stopped, is P2. Link the other tickets to this one as children; do not work them one by one.' },
        { area:'Investigation', checks:[
          { child:'HD-2216', missing:'Open INC0010527 and, under Link as related: child of, choose INC0010526, so this ticket carries the escalation.' },
          { child:'HD-2217', missing:'Open INC0010528 and, under Link as related: child of, choose INC0010526.' },
          { child:'HD-2218', missing:'Open INC0010529 and, under Link as related: child of, choose INC0010526.' },
          { seen:'ping:10.20.70.1', computer:'NS-WS-0233', missing:'On NS-WS-0233, ping the gateway: ping 10.20.70.1.' },
          { seen:'ping:files.northstar.example', computer:'NS-WS-0233', missing:'Ping a company server: ping files.northstar.example.' },
          { seen:'ping:www.example.com', computer:'NS-WS-0233', missing:'Ping a public site: ping www.example.com.' },
        ], good:'Inside vs outside first, then where the path changes.', fix:'Open each of the three other tickets and link it as a child of this one (Link as related: child of INC0010526), then on NS-WS-0233 ping 10.20.70.1 (1 ms), ping files.northstar.example (1 ms) and ping www.example.com (190–240 ms). Inside is fast; outside is slow.' },
        { area:'Diagnosis', checks:[
          { seen:'tracert:www.example.com', computer:'NS-WS-0233', missing:'Trace the way out: tracert www.example.com.' },
          { seen:'port:files.northstar.example:445', computer:'NS-WS-0233', missing:'Check the company network: Test-NetConnection files.northstar.example -Port 445.' },
          { evidence:'circuit', missing:'Open Network Operations\' evidence card for the internet circuit.' },
        ], good:'The primary circuit is down and traffic is on the backup (not one PC, not DNS).', fix:'Run tracert www.example.com (it leaves through nsrtr-backup-5g instead of nsrtr-fiber), Test-NetConnection files.northstar.example -Port 445 (True), and open the circuit card: the primary fiber has been down since 09:12 and the cellular backup is active.' },
        { area:'Action', checks:[
          { group:'Network Operations', missing:'Assign the parent ticket to Network Operations.' },
          { handoffNote:true, missing:'Write a handoff note with Reported, Tried, Result and Next action: the start time, the departments, the ping times and the tracert.' },
          { commentPattern:'upload|video', missing:'Ask people to hold off on large uploads and video until the main line is back.' },
          { commentTime:true, missing:'Say when you will send the next update, for example "by 10:00".' },
        ], good:'Escalated within the P2 respond target, with evidence; nothing restarted.', fix:'Assign the parent to Network Operations with a Reported / Tried / Result / Next action note, send the users one update that asks them to pause large uploads and video, and say when the next update comes. Critical (feedback only): treating it as four separate single-user tickets. Never restart a router or the firewall.' },
        { area:'Documentation', checks:[
          { note:true, missing:'Write a Reported / Tried / Result / Next action note.' },
          { attached:'KB-0108', missing:'Attach KB-0108 to the ticket.' },
          { comment:true, missing:'Write one update in plain words, with no internal terms, and a clear ask.' },
        ], good:'One update with a time for the next, plain words, a clear ask.', fix:'Attach KB-0108 and write the note. An update could say: "Hi, we know the internet is slow for everyone at the moment. Our main internet line is down, and we’re running on our backup connection, which is slower and has a monthly limit. Our network team is working with the provider. Everything inside Northstar, including the warehouse system and shared drives, is working normally. Please hold off on large uploads and video until it’s fixed. We’ll update you by 10:00. – Riley"' },
      ],
    } }),
  // Related records for 9-B: three callers from other departments, no feedback of
  // their own.
  hdTicket({ id:'HD-2216', ownSet:true, number:'INC0010527', requester:'Hana Okafor', department:'Customer Service', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-20T09:24:00Z', shortDescription:'Web is super slow today',
    description:'web is super slow today??',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      now:'2026-08-20T09:30:00Z', matrix:{ impact:'3', urgency:'2' }, link:true, comments:true,
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['fiber', 'circuit', 'cellular', 'nsrtr-backup-5g', 'tracert', 'Network Operations', 'Tier 1', 'P2', 'SLA', 'parent ticket'] },
    } }),
  hdTicket({ id:'HD-2217', ownSet:true, number:'INC0010528', requester:'Leah Brooks', department:'Marketing', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-20T09:26:00Z', shortDescription:'Can\'t upload the campaign video',
    description:'Can’t upload the campaign video, it’s been at 3% for 15 minutes.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      now:'2026-08-20T09:30:00Z', matrix:{ impact:'3', urgency:'2' }, link:true, comments:true,
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['fiber', 'circuit', 'cellular', 'nsrtr-backup-5g', 'tracert', 'Network Operations', 'Tier 1', 'P2', 'SLA', 'parent ticket'] },
    } }),
  hdTicket({ id:'HD-2218', ownSet:true, number:'INC0010529', requester:'Amir Patel', department:'Operations', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-20T09:28:00Z', shortDescription:'Teams keeps freezing',
    description:'Teams keeps freezing with a supplier.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      now:'2026-08-20T09:30:00Z', matrix:{ impact:'3', urgency:'2' }, link:true, comments:true,
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['fiber', 'circuit', 'cellular', 'nsrtr-backup-5g', 'tracert', 'Network Operations', 'Tier 1', 'P2', 'SLA', 'parent ticket'] },
    } }),
  // Ticket 9-C: a new starter's laptop failed to join because it was on guest
  // Wi-Fi. Read the error, find the DNS server, move to the corporate network and
  // join it cleanly into the department OU.
  hdTicket({ id:'HD-2219', ownSet:true, number:'INC0010530', requester:'Rosa Delgado', department:'Marketing', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-20T09:55:00Z', shortDescription:'The new hire\'s laptop won\'t join',
    description:'Hi, it’s Rosa Delgado, Marketing Manager. The new laptop for my new hire, who starts at 11, won’t \'join\'? Your desktop guy left a note saying it failed, and he’s out at another site. What does that even mean, and will it be ready??\n\nAttached note: Join failed — \'An Active Directory Domain Controller (AD DC) for the domain "northstar.example" could not be contacted.\' Laptop on Northstar-Guest Wi-Fi. — D. Okoye, Desktop Support',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: new starter laptop NS-LT-0418 failed to join ("AD DC … could not be contacted") per Desktop Support’s note; it was on Northstar-Guest; new starter at 11:00. Tried: ipconfig /all showed guest Wi-Fi with DNS 10.20.90.1; nslookup northstar.example failed. Forgot Northstar-Guest; wired at the bench: DNS 10.20.0.10, nslookup returned both domain controllers. Joined with the provisioning account per KB-0097 into OU=Marketing,OU=Workstations; restarted; gpupdate /force completed. Result: NS-LT-0418 in the Marketing OU; ready at 10:35 for the 11:00 start.',
    console: {
      now:'2026-08-20T10:00:00Z', matrix:{}, classify:{ categories:HD_ITS04_CATEGORIES, cis:['NS-LT-0418', 'Northstar-Guest (Wi-Fi)', 'NS-DC01', 'NS-LT-0417'], preset:{ contactType:'Chat' } },
      priorityCoach:{ impact:'3', urgency:'1', line:'One person (Impact 3). The new starter begins at 11:00 and needs the laptop, so Urgency 1: P3.' },
      kb:{ attach:true }, comments:true, resolutionCode:{ required:true },
      machines:{ 'NS-LT-0418':{ network:{
        adapters:[
          { name:'Ethernet', kind:'Ethernet', description:'Intel(R) Ethernet Connection I219-LM', media:'Disconnected', speed:'1 Gbps', mac:'3C-52-82-4B-05-18', ip:{ dhcp:true, address:'', dnsServers:[] }, lease:hdIts04Lease('10.20.10.209') },
          { name:'Wi-Fi', kind:'Wi-Fi', description:'Intel(R) Wi-Fi 6 AX201 160MHz', media:'Connected', mac:'3C-52-82-4B-05-19', ip:{ dhcp:true, address:'10.20.90.61', mask:'255.255.255.0', gateway:'10.20.90.1', dnsServers:['10.20.90.1'], dhcpServer:'10.20.90.1' },
            wifi:{ ssid:'Northstar-Guest', protocol:'Wi-Fi 5 (802.11ac)', security:'WPA2-Personal', band:'5 GHz', channel:36, signal:80, linkRate:400, known:[{ ssid:'Northstar-Guest', security:'WPA2-Personal' }] } },
        ],
        routes:{ guest:[{ address:'198.51.100.1', ms:6 }], corp:[{ name:'nsfw01', address:'10.20.255.1' }, { name:'nsrtr-fiber', address:'10.20.255.2' }, { address:'203.0.113.1', ms:9 }] },
        publicDns:{ 'www.example.com':'93.184.215.14' } },
        domain:{ joined:false }, computer:{ ou:'', trust:'Not joined' } } },
      actions:[{ id:'bench-cable', text:'Plug the laptop into a wired port at the Service Desk bench', feedback:'The laptop is plugged into the bench port and has taken an address from the company network.', link:{ computer:'NS-LT-0418', adapter:'Ethernet', renew:true } }],
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['KB-0097', 'domain', 'domain controller', 'AD DC', 'OU', 'DNS', 'nslookup', 'ipconfig', 'gpupdate', 'Active Directory', 'provisioning account', 'Northstar-Guest', 'NS-LT-0418', 'D. Okoye', 'Desktop Support', 'Tier 2'],
        needs:[{ label:'Says it was on guest Wi-Fi with guest DNS', pattern:'Northstar-Guest|guest' }, { label:'Names the OU (OU=Marketing,OU=Workstations)', pattern:'OU=Marketing,OU=Workstations' }, { label:'Names KB-0097 or the provisioning account', pattern:'KB-0097|provisioning' }, { label:'Says gpupdate /force completed', pattern:'gpupdate' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Hardware', subcategory:'New device setup', ci:'NS-LT-0418' }, missing:'Set Category Hardware › New device setup and CI NS-LT-0418, the new laptop.' }, { priority:'P3', missing:'Set Impact 3 (one person) and Urgency 1 (a fixed 11:00 start). That makes the ticket P3.' }], good:'One person, a fixed 11:00 start: Impact 3 × Urgency 1, P3.', fix:'Set Category Hardware › New device setup, CI NS-LT-0418, Impact 3 and Urgency 1. One person with a fixed 11:00 start is P3.' },
        { area:'Investigation', checks:[
          { typed:'^\\s*ipconfig\\s+/all\\b', computer:'NS-LT-0418', missing:'On NS-LT-0418, type ipconfig /all and read which network and which DNS server the laptop is using.' },
          { typed:'^\\s*(nslookup|resolve-dnsname)\\s+northstar\\.example\\b', computer:'NS-LT-0418', missing:'Type nslookup northstar.example and read the answer.' },
        ], good:'Read the error first, then the DNS server.', fix:'Read the error ("could not be contacted" is almost always DNS), then on NS-LT-0418 type ipconfig /all (Northstar-Guest, 10.20.90.61, DNS 10.20.90.1) and nslookup northstar.example (Non-existent domain).' },
        { area:'Diagnosis', checks:[{ kb:'KB-0097', missing:'Search the knowledge base for "join" and open KB-0097. Step 1 says what the computer must be on first.' }], good:'Guest Wi-Fi means no company DNS, so no domain controller (not a broken laptop, not the account).', fix:'Open KB-0097. The guest network can’t find the domain, so no domain controller answers. The laptop and the account are fine.' },
        { area:'Action', checks:[
          { action:'wifi-forget', missing:'Settings › Network & internet › Wi-Fi › Manage known networks › Forget Northstar-Guest.' },
          { action:'cable-connected', missing:'Plug the laptop into a wired port at the Service Desk bench.' },
          { seen:'ipconfig-all', computer:'NS-LT-0418', after:'cable-connected', missing:'After you plug in, type ipconfig /all again. It should show Ethernet with DNS 10.20.0.10.' },
          { seen:'nslookup:northstar.example', computer:'NS-LT-0418', after:'cable-connected', missing:'Type nslookup northstar.example again. It should return both domain controllers.' },
          { action:'domain-join', missing:'Settings › System › About › Domain or workgroup › Change. Choose the domain northstar.example and Use the provisioning account (KB-0097).' },
          { machine:{ computer:'NS-LT-0418', path:['computer', 'ou'], value:'OU=Marketing,OU=Workstations' }, missing:'Choose the OU OU=Marketing,OU=Workstations: the new starter works in Marketing.' },
          { actionsAfter:{ after:'domain-join', action:'restart', min:1 }, missing:'Restart the laptop to finish the join.' },
          { typed:'^\\s*gpupdate\\s+/force\\b', computer:'NS-LT-0418', missing:'After the restart, type gpupdate /force.' },
          { serverSeen:'ad-computer:NS-LT-0418', missing:'Open Active Directory › Computers, find NS-LT-0418 and press Open on its row. It should be in OU=Marketing,OU=Workstations.' },
        ], good:'Corporate network, the provisioning account, the department OU, verified in Active Directory.', fix:'Forget Northstar-Guest, plug into a wired port, check ipconfig /all and nslookup northstar.example again, join with the provisioning account into OU=Marketing,OU=Workstations, restart, type gpupdate /force and check Active Directory › Computers. Never type a password. Critical (feedback only): joining into the default Computers container; using your own or the user’s account.' },
        { area:'Documentation', checks:[
          { note:true, missing:'Write a Reported / Tried / Result note.' },
          { attached:'KB-0097', missing:'Attach KB-0097 to the ticket.' },
          { comment:true, missing:'Write a customer note for Rosa in plain words. Explain "join" without jargon.' },
          { status:'Resolved', missing:'Resolve the ticket once the laptop is ready.' },
        ], good:'A manager-friendly reply that explains "join" without jargon.', fix:'Write a Reported / Tried / Result note, attach KB-0097 and resolve the ticket. A customer note could say: "Hi Rosa, the laptop is ready for your new starter at 11. \'Joining\' means registering the laptop with Northstar’s company network, so your new starter can sign in with their work account and get all the usual settings. It had been set up on the guest Wi-Fi, which can’t reach that system. We connected it to the company network and finished the setup. We’re closing your ticket now; call us if anything stops working. – Riley"' },
      ],
    } }),
  // Ticket 9-D: a personal phone can't join Northstar-Corp. It has no certificate
  // and there is no password to give. It uses Northstar-Guest and the work apps.
  hdTicket({ id:'HD-2220', ownSet:true, number:'INC0010531', requester:'Zoe Lin', department:'Sales', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-20T10:20:00Z', shortDescription:'phone wont connect',
    description:'From: zlin@northstar.example\nSubject: phone wont connect\nMy personal iPhone won’t connect to Northstar-Corp. It keeps asking for a username and some \'certificate\' thing. My old phone was a company one and it just worked. What’s the password?',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: personal iPhone can’t join Northstar-Corp (asks for username and certificate); asked for the password. Tried: personal device, not in Intune; Northstar-Corp is certificate-based for company devices only (KB-0093); guided Zoe to Northstar-Guest and to Outlook and Teams with app protection. Result: Zoe confirmed mail and Teams work on her phone.',
    console: {
      now:'2026-08-20T10:25:00Z', matrix:{}, classify:{ categories:HD_ITS04_CATEGORIES, cis:['Northstar-Corp (Wi-Fi)', 'Northstar-Guest (Wi-Fi)', 'zlin', 'Outlook'], preset:{ contactType:'Email' } },
      priorityCoach:{ impact:'3', urgency:'3', line:'One person (Impact 3). Her work email works on her laptop, so the phone is a convenience (Urgency 3): P5.' },
      kb:{ attach:true }, comments:true, resolutionCode:{ required:true },
      caller:{ name:'Zoe Lin', questions:[
        { id:'phone', text:'Is this your own phone or a company phone?', reply:'It’s my personal iPhone. My old phone was a company one.' },
        { id:'mail', text:'Please open Outlook on your phone. Is your work mail loading?', reply:'Yes, my mail is loading.', replyBefore:'I don’t have my work mail on the phone yet.', afterAction:'phone-outlook-added', confirms:true },
      ] },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['KB-0093', 'Intune', 'BYOD', 'WPA3-Enterprise', 'WPA2', 'app protection', 'Company Portal', 'MDM', 'SSID', 'Entra', 'zlin', 'Tier 2'],
        needs:[{ label:'Says it is a personal phone and not in Intune', pattern:'personal|Intune|BYOD' }, { label:'Names KB-0093', pattern:'KB-0093' }, { label:'Says she joined Northstar-Guest', pattern:'Northstar-Guest|guest' }, { label:'Says mail and Teams were confirmed', pattern:'(?=[\\s\\S]*(?:mail|Outlook))(?=[\\s\\S]*Teams)' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Network', subcategory:'Wireless – mobile', ci:'Northstar-Corp (Wi-Fi)' }, missing:'Set Category Network › Wireless – mobile and CI Northstar-Corp (Wi-Fi).' }, { priority:'P5', missing:'Set Impact 3 (one person) and Urgency 3 (her work email works on her laptop). That makes the ticket P5.' }], good:'One person, a convenience (email works on her laptop): Impact 3 × Urgency 3, P5.', fix:'Set Category Network › Wireless – mobile, CI Northstar-Corp (Wi-Fi), Impact 3 and Urgency 3. One person, a convenience: P5.' },
        { area:'Investigation', checks:[
          { chat:['phone'], missing:'Ask Zoe whether this is her own phone or a company phone.' },
          { serverSeen:'phone:zlin-phone', missing:'Open Zoe’s phone and read its Wi-Fi networks.' },
        ], good:'Company phone or personal?', fix:'Ask whether it is her own phone, and open her phone. It is a personal phone, and Intune shows no device for Zoe. Her old phone was a company phone, which got its Wi-Fi certificate from Intune.' },
        { area:'Diagnosis', checks:[{ kb:'KB-0093', missing:'Search the knowledge base for "personal phone" and open KB-0093.' }], good:'Enterprise Wi-Fi needs a certificate a personal phone doesn’t have (not a wrong password).', fix:'Open KB-0093. Northstar-Corp checks a certificate, so there is no password, and a personal phone can’t join it.' },
        { area:'Action', checks:[
          { action:'phone-wifi-join', missing:'On Zoe’s phone, join Northstar-Guest with today’s passphrase from the reception screen.' },
          { action:'phone-outlook-added', missing:'On Zoe’s phone, open Outlook and add her work account.' },
          { confirmed:'mail', missing:'Ask Zoe to open Outlook and confirm her work mail loads.' },
          { serverSeen:'phone-app:zlin-phone:teams', missing:'On Zoe’s phone, open Teams and check that it opens.' },
        ], good:'Policy followed, a working result checked.', fix:'Join Northstar-Guest with today’s passphrase from the reception screen, open Outlook and add the work account, and check that mail arrives and Teams opens (ask Zoe to confirm the mail). Critical (feedback only): sharing any network credential, key or certificate; putting a personal phone on Northstar-Corp.' },
        { area:'Documentation', checks:[
          { notePattern:'KB-0093', missing:'Name KB-0093 in your note.' },
          { note:true, missing:'Write a Reported / Tried / Result note.' },
          { attached:'KB-0093', missing:'Attach KB-0093 to the ticket.' },
          { comment:true, missing:'Write a customer note for Zoe in plain words, with no internal terms.' },
          { status:'Resolved', missing:'Resolve the ticket once Zoe confirms.' },
        ], good:'A friendly "no" with what she can do instead.', fix:'Name KB-0093 in a Reported / Tried / Result note, attach it and resolve the ticket. A customer note could say: "Hi Zoe, the Northstar-Corp Wi-Fi only works on company-managed phones, which get a security certificate automatically, so there isn’t a password we can share. Your personal phone uses Northstar-Guest instead (today’s code is on the reception screen), and Outlook and Teams now have your work email and chat. We’re closing your ticket now; call us if anything stops working. – Riley"' },
      ],
    } }),
  // Ticket 9-E: a remote worker hasn't connected the VPN. At home the laptop uses
  // the home router's DNS, which doesn't know company names.
  hdTicket({ id:'HD-2221', ownSet:true, number:'INC0010532', requester:'Gabriel Moss', department:'Sales', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-20T10:10:00Z', shortDescription:'I can\'t open the Sales drive from home',
    description:'Hi, it’s Gabriel in Sales. I’m working from home today, my first time doing it. Email and websites are fine, but the Sales drive and the intranet won’t open. It just says it can’t find them. It all worked yesterday in the office.\n\nCall note: Gabriel is at home on the phone with his laptop. He reads you his screen and types what you ask.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: working from home for the first time; email and web fine, Sales share and intranet "can’t be found"; fine yesterday in the office. Tried: home Wi-Fi with DHCP (192.168.0.34), DNS is the home router; VPN adapter disconnected; nslookup intranet failed via 192.168.0.1. Connected Northstar VPN Client: VPN adapter 10.20.250.37, company DNS; nslookup intranet → 10.20.0.50; files:445 answers. Result: Gabriel opened the Sales share and the intranet; KB-0109 sent.',
    console: {
      now:'2026-08-20T10:15:00Z', matrix:{}, classify:{ categories:HD_ITS04_CATEGORIES, cis:['NS-LT-0419', 'Northstar VPN Client', 'vpn.northstar.example', 'gmoss'], preset:{ contactType:'Phone' } },
      priorityCoach:{ impact:'3', urgency:'2', line:'One person (Impact 3). Email and websites still work, so he can still work (Urgency 2): P4.' },
      kb:{ attach:true }, comments:true, resolutionCode:{ required:true },
      machines:{ 'NS-LT-0419':{ network:{
        adapters:[
          { name:'Wi-Fi', kind:'Wi-Fi', description:'Intel(R) Wi-Fi 6 AX201 160MHz', media:'Connected', mac:'3C-52-82-4B-06-19', ip:{ dhcp:true, address:'192.168.0.34', mask:'255.255.255.0', gateway:'192.168.0.1', dnsServers:['192.168.0.1'], dhcpServer:'192.168.0.1' },
            wifi:{ ssid:'HomeNet-5G', protocol:'Wi-Fi 5 (802.11ac)', security:'WPA2-Personal', band:'5 GHz', channel:40, signal:75, linkRate:433, known:[{ ssid:'HomeNet-5G', security:'WPA2-Personal' }] } },
          { name:'Northstar VPN', kind:'VPN', description:'Northstar VPN Adapter', media:'Disconnected', mac:'00-FF-00-4B-06-19', ip:{ dhcp:true, address:'', dnsServers:[] } },
        ],
        routes:{ outside:[{ address:'100.64.0.1', ms:8 }, { address:'198.51.100.5', ms:11 }] },
        publicDns:{ 'www.example.com':'93.184.215.14' } },
        vpnClient:{ gateway:'vpn.northstar.example', adapter:'Northstar VPN', address:'10.20.250.37', lastConnected:'Never' } } },
      caller:{ name:'Gabriel Moss', questions:[
        { id:'open', text:'Please open the Sales drive and the intranet. Do they open now?', reply:'Yes, both open now.', replyBefore:'It still says it can’t find them.', afterAction:'vpn-connect', confirms:true },
      ] },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['KB-0109', 'VPN adapter', 'DNS', 'nslookup', 'ipconfig', 'Test-NetConnection', '445', 'port', 'gateway', 'NS-LT-0419', '10.20.250.37', '192.168.0.1', 'Tier 2'],
        needs:[{ label:'Says he is at home and DNS was the home router', pattern:'home' }, { label:'Says the VPN was not connected', pattern:'VPN' }, { label:'Says the check after connecting (intranet or files)', pattern:'intranet|files|445' }, { label:'Names KB-0109', pattern:'KB-0109' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Network', subcategory:'VPN / remote access', ci:'NS-LT-0419' }, missing:'Set Category Network › VPN / remote access and CI NS-LT-0419, Gabriel’s laptop.' }, { priority:'P4', missing:'Set Impact 3 (one person) and Urgency 2 (email and web still work). That makes the ticket P4.' }], good:'One person, email and web still work: Impact 3 × Urgency 2, P4.', fix:'Set Category Network › VPN / remote access, CI NS-LT-0419, Impact 3 and Urgency 2. One person with email and web still working is P4.' },
        { area:'Investigation', checks:[
          { typed:'^\\s*ipconfig\\s+/all\\b', computer:'NS-LT-0419', missing:'Gabriel reads you his screen and types what you ask. Have him type ipconfig /all and read where he is, which DNS server he is using and whether the VPN adapter is up.' },
          { typed:'^\\s*(nslookup|resolve-dnsname)\\s+intranet\\b', computer:'NS-LT-0419', missing:'Have him type nslookup intranet.northstar.example.' },
          { seen:'vpn-client', computer:'NS-LT-0419', missing:'Open Northstar VPN Client on his laptop and read its status.' },
        ], good:'Where is he, which DNS server is he using, is the VPN adapter up?', fix:'Ask him to type ipconfig /all (HomeNet-5G, DNS 192.168.0.1, Northstar VPN: Media disconnected) and nslookup intranet.northstar.example (Non-existent domain: his home router doesn’t know company names), then open Northstar VPN Client (Disconnected, never connected on this laptop).' },
        { area:'Diagnosis', checks:[{ kb:'KB-0109', missing:'Search the knowledge base for "vpn" and open KB-0109.' }], good:'Off-site without the VPN (not DNS on the company side, not his account).', fix:'Open KB-0109. Company names, file shares and the intranet work only inside Northstar’s network, so from home the VPN has to be connected first.' },
        { area:'Action', checks:[
          { action:'vpn-connect', missing:'Open Northstar VPN Client › Connect, then confirm that Gabriel approved the sign-in on his phone.' },
          { seen:'ipconfig-all', computer:'NS-LT-0419', after:'vpn-connect', missing:'After it connects, have him type ipconfig /all again. The Northstar VPN adapter should show 10.20.250.37 and DNS 10.20.0.10.' },
          { seen:'nslookup:intranet.northstar.example', computer:'NS-LT-0419', after:'vpn-connect', missing:'Type nslookup intranet.northstar.example again. It should return 10.20.0.50.' },
          { seen:'port:files.northstar.example:445', computer:'NS-LT-0419', after:'vpn-connect', missing:'Type Test-NetConnection files.northstar.example -Port 445. It should say True.' },
          { confirmed:'open', missing:'Ask Gabriel to open the Sales drive and the intranet and confirm they open.' },
        ], good:'Connected, then proved with nslookup and port 445.', fix:'Connect Northstar VPN Client, then check ipconfig /all, nslookup intranet.northstar.example and Test-NetConnection files.northstar.example -Port 445, and ask Gabriel to open the Sales drive and the intranet. Critical (feedback only): changing his home router or his laptop’s address settings.' },
        { area:'Documentation', checks:[
          { note:true, missing:'Write a Reported / Tried / Result note.' },
          { attached:'KB-0109', missing:'Attach KB-0109 so Gabriel gets it for next time.' },
          { comment:true, missing:'Write a customer note for Gabriel in plain words, with a short "next time" line.' },
          { status:'Resolved', missing:'Resolve the ticket once Gabriel confirms.' },
        ], good:'A short "next time" line.', fix:'Write a Reported / Tried / Result note, attach KB-0109 and resolve the ticket. A customer note could say: "Hi Gabriel, you’re all set. Company drives and the intranet only open inside Northstar’s network, so from home the laptop needs the Northstar VPN app connected first. We’ve connected it, and your drive and the intranet are open. I’ve sent you a short guide for next time: connect the VPN first, then open your files. – Riley"' },
      ],
    } }),
  // Module 11 (key its-09) Practice It. Lab 11.8 (coach hd-m09, HD_COACHED_SETS
  // 'its-09-guided') is SEC-2135 (Part A), SEC-2226 (Part B) and the floor 4
  // drill HD-2232 to HD-2238 (Part C). The people and computers are the set's
  // (HD_ITS09_*). The mail, Intune, sign-in and alert screens are each ticket's
  // own console.cloud. expectedResolution holds the model work note. Practice
  // feedback only, never points. No inbox rule and no approved MFA prompt exist
  // in any fixture here: every check in Part A comes back clean.
  // Part A: a credential phish sent to ten people; Grace Kim clicked nothing.
  hdTicket({ id:'SEC-2135', ownSet:true, number:'INC0010538', requester:'Grace Kim', department:'Human Resources', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-27T08:55:00Z', shortDescription:'"IT" wants my password',
    description:'Hi, it’s Grace in HR. I got an email from "IT Service Desk" saying my mailbox will be deactivated unless I verify my password today. I didn’t click it. Is it real? I’m calling from my desk phone.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: Grace Kim (HR) received "Mailbox deactivation notice – verify today" from "Northstar IT Service Desk" <it-support@northstar-helpdesk.example.net> at 08:12. She didn’t click, reply or open anything; she called at 08:55. Tried: Headers: Reply-To northstar.itdesk@freemail.example, Return-Path bounce@mailer.example-login.test; spf=fail, dkim=none, dmarc=fail. Link previewed, not opened: hxxps://northstar-verify[.]example-login[.]test/login. Grace reported it with Report phishing; the message is kept in her mailbox (alert SEC-405). Message trace: the same message to 9 other staff at 08:12. Grace’s sign-in log: last sign-in 07:58, nothing since; mailbox audit: no rules, no changes. No account changes made. Result: A credential-phishing campaign to 10 staff. No sign of a click or a compromise so far. Next action: Security Operations (A. Bianchi, warm handoff) blocks the sender and removes the message from all 10 mailboxes. Service Desk lets Grace know when it’s done.',
    console: {
      now:'2026-08-27T08:55:00Z', matrix:{}, classify:{ categories:HD_ITS09_CATEGORIES, cis:['Exchange Online', 'Outlook', 'gkim'], preset:{ contactType:'Phone' } },
      priorityCoach:{ impact:'2', urgency:'1', line:'It went to more than one person, and anyone could click at any minute: Impact 2 and Urgency 1 give P2.' },
      caller:{ name:'Grace Kim', style:'phone', questions:[
        { id:'clicked', text:'Did you click, reply or open anything in the message?', reply:'No, I just read it and called you.' },
        { id:'when', text:'When did it arrive?', reply:'It was in my inbox when I got in this morning, about 08:12.' },
      ] },
      kb:{ attach:true }, comments:true, handoff:{}, warmHandoff:true,
      cloud:{
        mail:{
          open:['m-grace-phish'],
          messages:{
            'm-grace-phish':{
              from:{ name:'Northstar IT Service Desk', address:'it-support@northstar-helpdesk.example.net' }, replyTo:'northstar.itdesk@freemail.example', returnPath:'bounce@mailer.example-login.test',
              to:['Grace Kim <grace.kim@northstar.example>'], date:'Thu 08:12', subject:'Mailbox deactivation notice – verify today',
              auth:{ spf:'fail', dkim:'none', dmarc:'fail' },
              body:'Hello,\n\nYour Northstar mailbox will be deactivated today unless you verify your password.\n\nVerify now: https://northstar-verify.example-login.test/login\n\nIf you do not verify today, you will lose access to email and Teams.\n\nNorthstar IT Service Desk',
              attachments:[],
              links:[{ text:'Verify now', url:'https://northstar-verify.example-login.test/login' }],
            },
          },
          trace:[
            { message:'m-grace-phish', sender:'it-support@northstar-helpdesk.example.net', subject:'Mailbox deactivation notice – verify today', recipient:'Grace Kim', delivered:'Thu 08:12', status:'Delivered' },
            { message:'m-grace-phish', sender:'it-support@northstar-helpdesk.example.net', subject:'Mailbox deactivation notice – verify today', recipient:'Nina Patel', delivered:'Thu 08:12', status:'Delivered' },
            { message:'m-grace-phish', sender:'it-support@northstar-helpdesk.example.net', subject:'Mailbox deactivation notice – verify today', recipient:'Tom Becker', delivered:'Thu 08:12', status:'Delivered' },
            { message:'m-grace-phish', sender:'it-support@northstar-helpdesk.example.net', subject:'Mailbox deactivation notice – verify today', recipient:'Priya Nair', delivered:'Thu 08:12', status:'Delivered' },
            { message:'m-grace-phish', sender:'it-support@northstar-helpdesk.example.net', subject:'Mailbox deactivation notice – verify today', recipient:'Maya Chen', delivered:'Thu 08:12', status:'Delivered' },
            { message:'m-grace-phish', sender:'it-support@northstar-helpdesk.example.net', subject:'Mailbox deactivation notice – verify today', recipient:'Marcus Lee', delivered:'Thu 08:12', status:'Delivered' },
            { message:'m-grace-phish', sender:'it-support@northstar-helpdesk.example.net', subject:'Mailbox deactivation notice – verify today', recipient:'Hana Okafor', delivered:'Thu 08:12', status:'Delivered' },
            { message:'m-grace-phish', sender:'it-support@northstar-helpdesk.example.net', subject:'Mailbox deactivation notice – verify today', recipient:'Sam Rivera', delivered:'Thu 08:12', status:'Delivered' },
            { message:'m-grace-phish', sender:'it-support@northstar-helpdesk.example.net', subject:'Mailbox deactivation notice – verify today', recipient:'Leah Brooks', delivered:'Thu 08:12', status:'Delivered' },
            { message:'m-grace-phish', sender:'it-support@northstar-helpdesk.example.net', subject:'Mailbox deactivation notice – verify today', recipient:'Omar Haddad', delivered:'Thu 08:12', status:'Delivered' },
          ],
          mailboxes:{
            'u-1006':{ rules:[], audit:[{ time:'Thu 07:58', activity:'MailboxLogin', client:'Outlook', ip:'10.20.20.102' }, { time:'Wed 16:52', activity:'MailboxLogin', client:'Outlook', ip:'10.20.20.102' }] },
          },
          report:{ 'm-grace-phish':{ by:'u-1006', alert:{ id:'SEC-405', title:'Reported phishing campaign', severity:'Medium', user:'Grace Kim', device:'None (a mail campaign)', signal:'Credential-phishing message to 10 staff, reported by a user' } } },
        },
        entra:{ users:{ 'u-1006':{ methods:[{ method:'Microsoft Authenticator', device:'Grace’s own phone', registered:'Last year' }], sspr:'Registered', revokeSessions:true, signIns:[
          { time:'Wed 08:03', app:'Microsoft 365', device:'Windows 11', ip:'10.20.20.102', location:'Head office', status:'Success', mfa:'Microsoft Authenticator' },
          { time:'Wed 16:52', app:'Microsoft Teams', device:'Windows 11', ip:'10.20.20.102', location:'Head office', status:'Success', mfa:'Microsoft Authenticator' },
          { time:'Thu 07:58', app:'Microsoft 365', device:'Windows 11', ip:'10.20.20.102', location:'Head office', status:'Success', mfa:'Microsoft Authenticator' },
        ] } } },
        alerts:true,
      },
      machines:{ 'NS-WS-0458':{ signedInGroups:['Domain Users', 'GG-ServiceDesk-T1'], localAdministrators:['NORTHSTAR\\Administrator'] } },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['SPF', 'DKIM', 'DMARC', 'Authentication-Results', 'Reply-To', 'Return-Path', 'header', 'headers', 'message trace', 'mailbox audit', 'sign-in log', 'inbox rule', 'indicators', 'SEC-405', 'KB-0050', 'KB-0112', 'SOC', 'Security Operations', 'Tier 2', 'P2'],
        needs:[{ label:'Says what Grace did (no click, no reply)', pattern:'\\b(click|repl(y|ied))' }, { label:'Names an indicator (the sender, the Reply-To or the link)', pattern:'freemail|example-login|northstar-helpdesk' }, { label:'Says where the evidence is kept (her mailbox)', pattern:'kept|retained|mailbox' }, { label:'Says no account was changed', pattern:'(no account change|no accounts? (was|were) changed|no change|nothing (has been |was )?changed|changed nothing|made no change|(did not|didn[’\']t) change)(?![^.]*\\byet\\b)' }, { label:'Gives the impact (how many people got it)', pattern:'\\b(10|ten)\\b' }, { label:'Says what Security Operations is asked to do', pattern:'block|remove' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Security', subcategory:'Phishing (reported)', ci:'Exchange Online' }, missing:'Set Category Security › Phishing (reported) and CI Exchange Online.' }, { priority:'P2', missing:'Set Impact 2 and Urgency 1: it went to more than one person and anyone could click at any minute. That makes the ticket P2.' }], good:'Security › Phishing (reported) on Exchange Online, P2.', fix:'Set Category Security › Phishing (reported), CI Exchange Online, Impact 2 and Urgency 1. The ticket is P2.' },
        { area:'Investigation', checks:[
          { typed:'whoami\\s+/groups', computer:'NS-WS-0458', missing:'On your own workstation NS-WS-0458, type whoami /groups. Open suspicious content only in your everyday account.' },
          { chat:['clicked'], missing:'Ask Grace whether she clicked, replied or opened anything.' },
          { serverSeen:'mail-headers:m-grace-phish', missing:'Open the message in the mail inspector and compare From, Reply-To and Return-Path.' },
          { serverSeen:'mail-auth:m-grace-phish', missing:'Open Authentication-Results in the mail inspector.' },
          { serverSeen:'mail-link:m-grace-phish:0', missing:'Preview the Verify now link. Never click it.' },
        ], good:'You checked you were in your everyday account, asked Grace what she did, compared the three addresses, read Authentication-Results and previewed the link without opening it.', fix:'Type whoami /groups on NS-WS-0458 and read the groups. Ask Grace whether she clicked. In the mail inspector compare From, Reply-To and Return-Path, open Authentication-Results (spf, dkim and dmarc all fail), and press Preview link. Never click it.' },
        { area:'Diagnosis', checks:[
          { serverSeen:'mail-trace', missing:'In Exchange admin, run a message trace on the sender.' },
          { serverSeen:'alert:SEC-405', missing:'After Grace reports it, open alert SEC-405 in Endpoint Security.' },
          { serverSeen:'entra-signins:u-1006', missing:'Open Grace’s Entra sign-in log.' },
          { serverSeen:'mail-rules:u-1006', missing:'Open Grace’s mailbox audit and read Inbox rules.' },
          { serverSeen:'mail-audit:u-1006', missing:'Open Grace’s mailbox audit and read the Audit log.' },
        ], good:'The message went to 10 people, SEC-405 is linked to this ticket, and Grace’s sign-in log and mailbox audit are clean: nobody is in yet.', fix:'Run a message trace on the sender (10 recipients, delivered 08:12), open alert SEC-405, then open Grace’s sign-in log (last sign-in 07:58, nothing since) and her mailbox audit (no inbox rules, no changes). Clean means nobody is in yet.' },
        { area:'Action', checks:[
          { action:'mail-reported', missing:'Ask Grace to press Report phishing in Outlook, and not to delete or forward the message.' },
          { group:'Security Operations (SOC)', missing:'Assign the ticket to Security Operations (SOC).' },
          { warmHandoff:true, missing:'Press Warm handoff: a P2 security ticket is called in, not left in a queue.' },
        ], good:'Grace reported it so the message is kept as evidence, and Security Operations (SOC) has the ticket and a phone call.', fix:'Ask Grace to press Report phishing (no deleting, no forwarding), assign the ticket to Security Operations (SOC) and press Warm handoff. Tier 1 changes no account.' },
        { area:'Documentation', checks:[
          { attached:'KB-0050', missing:'Attach KB-0050, the warm-handoff template.' },
          { handoffNote:true, missing:'Write a handoff note with Reported, Tried, Result and Next action before you hand it on.' },
          { note:true, missing:'Complete the note: it needs what Grace did, an indicator, where the evidence is, that no account was changed, how many people got it and what Security Operations is asked to do.' },
          { comment:true, missing:'Reply to Grace in plain words. Say “our security team”, not Security Operations or SOC, and leave out ticket, alert and KB numbers and header names such as SPF or Reply-To.' },
        ], good:'KB-0050 attached, a complete note with the eight handoff fields and a plain-words reply to Grace.', fix:'Attach KB-0050 and write a Reported / Tried / Result / Next action note. Then reply to Grace: "Hi Grace, thank you for checking with us first. You were right: that email isn’t from us. Northstar IT never asks for your password by email. It’s reported and kept as evidence, and our security team is removing it from everyone who received it. You don’t need to do anything else; please don’t forward it. – Riley"' },
      ],
    } }),
  // Part B: a company phone stolen from a car. Lock it, leave Wipe to Security
  // Operations, read the sign-in log since the theft.
  hdTicket({ id:'SEC-2226', ownSet:true, number:'INC0010539', requester:'Andre Osei', department:'Sales', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-27T09:10:00Z', shortDescription:'My work phone was stolen',
    description:'It’s Andre Osei in Sales. Someone broke into my car at a client’s site. My work phone was in the glovebox. It happened around 08:20; I only noticed at 08:50. I’m calling on Tom’s phone.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: Andre Osei (Sales) says his company phone NS-PH-0004 was stolen from his car at a client site about 08:20; he noticed at 08:50 and called at 09:10 from a colleague’s phone. Tried: Verified per KB-0099 (employee ID; manager Omar Haddad confirmed in Teams 09:14). Intune: last check-in 08:14, compliant; remote lock sent. Wipe left to the SOC. Entra sign-in log: last sign-in 08:11 (Outlook mobile, NS-PH-0004); none since 08:20. Result: Phone locked at its next check-in; no sign of use since the theft. Next action: Security Operations (A. Bianchi, warm handoff) decides on a wipe and watches the account. Andre raises a replacement through a hardware request; Omar approves.',
    console: {
      now:'2026-08-27T09:10:00Z', matrix:{}, classify:{ categories:HD_ITS09_CATEGORIES, cis:['NS-PH-0004', 'Outlook', 'Microsoft Intune', 'aosei'], preset:{ contactType:'Phone' } },
      priorityCoach:{ impact:'2', urgency:'1', line:'Company mail and customer data are on a phone someone else has now: Impact 2 and Urgency 1 give P2.' },
      verification:{ prompt:'Andre Osei is on the phone, and he wants his stolen phone locked. He is calling on a colleague’s mobile. How do you verify it’s really Andre? (KB-0099)', options:[
        { id:'name', text:'Accept it: he gives his name and says the phone is stolen', feedback:'Not verification. Anyone can say a phone is stolen. KB-0099: check his employee ID against the directory and get his manager\'s confirmation in Teams.' },
        { id:'callback', text:'Call Andre back on his mobile number in the User Directory', feedback:'That number is the stolen phone, and Andre is on a colleague\'s phone, so a callback can\'t reach him. When the lost device is the user\'s own phone, KB-0099 uses his employee ID and his manager\'s confirmation in Teams.' },
        { id:'id-manager', text:'Check his employee ID against the directory, then get his manager Omar Haddad\'s confirmation in Teams', pass:true, feedback:'Verified 09:14. His employee ID E-71108 matches the directory, and Omar Haddad confirmed in Teams: "Yes, that\'s Andre, he just told me." A lock protects the company and can be undone, so this check is enough.', history:'Identity verified per KB-0099: employee ID E-71108 matched the directory; manager Omar Haddad confirmed in Teams 09:14.' },
      ] },
      caller:{ name:'Andre Osei', style:'phone', questions:[
        { id:'when', text:'When did it happen, and when did you last have the phone?', reply:'Around 08:20. I last used it just before that, and I only noticed it was gone at 08:50.' },
      ] },
      kb:{ attach:true }, comments:true, handoff:{}, warmHandoff:true,
      cloud:{
        intune:{ minOs:'17.5', devices:{ 'NS-PH-0004':{ user:'u-1108', ownership:'Corporate', model:'Northstar standard phone', os:'17.6', compliance:'Compliant', lastCheckIn:'Thu 08:14', lock:{ checkInMinutes:15 }, wipe:true } } },
        entra:{ users:{ 'u-1108':{ methods:[{ method:'Microsoft Authenticator', device:'NS-PH-0004', registered:'Last year' }], sspr:'Registered', revokeSessions:true, signIns:[
          { time:'Wed 08:09', app:'Microsoft Teams', device:'NS-PH-0004', ip:'198.51.100.24', location:'Orlando, US', status:'Success', mfa:'Microsoft Authenticator' },
          { time:'Wed 17:36', app:'Outlook mobile', device:'NS-PH-0004', ip:'198.51.100.24', location:'Orlando, US', status:'Success', mfa:'Microsoft Authenticator' },
          { time:'Thu 08:11', app:'Outlook mobile', device:'NS-PH-0004', ip:'198.51.100.24', location:'Orlando, US', status:'Success', mfa:'Microsoft Authenticator' },
        ] } } },
      },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['Intune', 'MDM', 'Entra', 'sign-in log', 'check-in', 'NS-PH-0004', 'KB-0099', 'KB-0050', 'SOC', 'Security Operations', 'compliant', 'P2'],
        needs:[{ label:'Gives the times (the theft and when he called)', pattern:'08:20|08:50|09:10' }, { label:'Says how he was verified (employee ID and his manager)', pattern:'employee ID|manager|Omar' }, { label:'Says the lock was sent', pattern:'lock' }, { label:'Says the wipe was left to Security Operations', pattern:'wipe' }, { label:'Says what the sign-in log showed (nothing since the theft)', pattern:'sign-in|signed in|none since|nothing since' }, { label:'Says who decides next', pattern:'Security Operations|SOC' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Security', subcategory:'Lost or stolen device', ci:'NS-PH-0004' }, missing:'Set Category Security › Lost or stolen device and CI NS-PH-0004.' }, { priority:'P2', missing:'Set Impact 2 and Urgency 1: company mail and customer data are on a phone someone else has. That makes the ticket P2.' }], good:'Security › Lost or stolen device on NS-PH-0004, P2.', fix:'Set Category Security › Lost or stolen device, CI NS-PH-0004, Impact 2 and Urgency 1. The ticket is P2.' },
        { area:'Investigation', checks:[
          { verified:true, missing:'Verify Andre with KB-0099: his employee ID against the directory, then his manager’s confirmation in Teams. A callback is impossible: the phone is stolen.' },
          { serverSeen:'intune-device:NS-PH-0004', missing:'Open Intune › Devices › NS-PH-0004 and read Last check-in.' },
          { serverSeen:'entra-signins:u-1108', missing:'Open Andre’s Entra sign-in log and read everything since 08:20.' },
        ], good:'You verified Andre without a callback, read the phone’s last check-in and checked his sign-in log: last row 08:11, nothing since the theft.', fix:'Check his employee ID and get Omar Haddad’s confirmation in Teams. Open Intune › Devices › NS-PH-0004 (last check-in 08:14, Compliant) and Andre’s sign-in log (last row 08:11, Outlook mobile, nothing since 08:20).' },
        { area:'Diagnosis', checks:[{ kb:'KB-0099', missing:'Search the knowledge base for "stolen phone" and open KB-0099.' }], good:'KB-0099: a lock is protective and can be undone, so Tier 1 does it; a wipe can’t be undone, so the SOC decides.', fix:'Open KB-0099. Lock the phone, leave Wipe to Security Operations, and read the sign-in log from the time of the loss.' },
        { area:'Action', checks:[
          { action:'intune-lock', missing:'In Intune, press Lock on NS-PH-0004.' },
          { group:'Security Operations (SOC)', missing:'Assign the ticket to Security Operations (SOC).' },
          { warmHandoff:true, missing:'Press Warm handoff: a P2 security ticket is called in, not left in a queue.' },
        ], good:'The lock is sent and the phone locks the next time it connects, and Security Operations (SOC) has the ticket and a phone call. Wipe stays with them.', fix:'Press Lock on NS-PH-0004 (Wipe says Security Operations only and does nothing), assign the ticket to Security Operations (SOC) and press Warm handoff.' },
        { area:'Documentation', checks:[
          { attached:'KB-0099', missing:'Attach KB-0099 to the ticket.' },
          { handoffNote:true, missing:'Write a handoff note with Reported, Tried, Result and Next action before you hand it on.' },
          { note:true, missing:'Complete the note: it needs the times, how he was verified, the lock, that Wipe is left to Security Operations, what the sign-in log showed and who decides next.' },
          { comment:true, missing:'Reply to Andre in plain words. Say “our security team”, not Security Operations or SOC, and leave out Intune, MDM, Entra, the sign-in log, check-in, compliant, the phone’s name, KB numbers and the priority.' },
        ], good:'KB-0099 attached, a complete handoff note and a plain-words reply to Andre.', fix:'Attach KB-0099, write a Reported / Tried / Result / Next action note, then reply to Andre: "Hi Andre, I’m sorry about your car. Your work phone will lock the next time it connects, and nobody has signed in to your account from it since this morning. Our security team has the ticket and will decide whether to erase it remotely. For a replacement, please raise a hardware request; Omar will approve it. – Riley"' },
      ],
    } }),
  // Part C: the floor 4 drill. HD-2232 is the parent (Celia Morales); HD-2233 to
  // HD-2237 are its children; HD-2238 (floor 2, a password reset) is unrelated and
  // left alone. Every ticket runs on the 10:10 clock, which "Advance 30 minutes"
  // moves. The comms room breaker tripped at 09:31, the UPS ran out at 09:57.
  hdTicket({ id:'HD-2232', ownSet:true, number:'INC0010546', requester:'Celia Morales', department:'Customer Service', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-27T10:00:00Z', shortDescription:'Nobody on the 4th floor has network',
    description:'Nobody on the 4th floor has network. Teams calls just dropped and we have customers waiting. I’m calling from my mobile phone.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: From 10:00, six tickets from floor 4 (Customer Service and Claims): no network, Teams calls dropped, printer offline. One more ticket in the same window (INC0010552, a password reset on floor 2) is unrelated. Tried: Proposed a major incident; Service Desk lead called. Linked INC0010547 to INC0010551 as children. Celia’s PC: "Network cable unplugged"; no Northstar-Corp on floor 4; floor printer offline. Monitoring: NS-SW-4F unreachable since 09:57; NS-UPS-4F on battery from 09:31, exhausted 09:57; Facilities: floor 4 comms room breaker tripped 09:31. Result: Floor 4’s switch (and the access points it powers) lost power when its UPS ran out after a breaker trip. P1, two departments. Next action: Network Operations owns the parent; Facilities is resetting the breaker. Service Desk posts updates on the parent every 30 minutes and verifies with Celia when power is back.',
    console: {
      now:'2026-08-27T10:10:00Z', matrix:{}, link:true, comments:true, handoff:{}, resolutionCode:{ required:true },
      priorityCoach:{ impact:'1', urgency:'1', line:'Two customer-facing departments are stopped (Impact 1), and nobody on the floor can work (Urgency 1): P1.' },
      majorIncident:{
        lead:{ name:'Morgan Lee', ack:'Got it. You run the tickets; updates every 30 minutes.' },
        childPriority:true,
        monitoring:{
          devices:[
            { id:'NS-SW-4F', status:'Unreachable', since:'Thu 09:57', note:'Floor 4 switch. The floor’s access points take their power from it.', then:[{ at:'2026-08-27T11:02:00Z', status:'Up', since:'Thu 11:02', note:'Back after power returned. The access points are up.' }] },
            { id:'NS-UPS-4F', status:'On battery', since:'Thu 09:31', note:'Battery exhausted Thu 09:57 · output off', then:[{ at:'2026-08-27T11:02:00Z', status:'Charging', since:'Thu 11:02', note:'Mains power back; battery recharging' }] },
          ],
          alerts:[{ source:'Facilities', text:'Floor 4 comms room: breaker tripped 09:31', time:'Thu 09:31' }],
        },
      },
      caller:{ name:'Celia Morales', style:'phone', questions:[
        { id:'icon', text:'What does your PC’s network icon say?', reply:'It says "Network cable unplugged".' },
        { id:'wifi', text:'Does Northstar-Corp show on your phone’s Wi-Fi list?', reply:'No. I can’t see Northstar-Corp anywhere on this floor.' },
        { id:'printer', text:'What does the floor printer show?', reply:'The printer screen says Offline.' },
        { id:'retry', text:'Please try Teams and the printer again and tell me what you see.', reply:'Okay, trying them now.' },
      ] },
      arrivals:[{ id:'power-back', from:'Celia Morales', text:'Teams is back, the printer too.', when:{ clock:'2026-08-27T11:02:00Z' } }],
      teamMessages:[{ id:'facilities', to:'Facilities', from:'Facilities', text:'The floor 4 comms room breaker tripped at 09:31 and the UPS ran out at 09:57. Can someone reset the breaker?', reply:'Got it. We’re sending someone to the floor 4 comms room now to reset the breaker.' }],
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['NS-SW-4F', 'NS-UPS-4F', 'UPS', 'PoE', 'switch', 'access point', 'access points', 'breaker', 'Network Operations', 'major incident', 'parent', 'child', 'P1', 'SLA'],
        needs:[{ label:'Names the monitoring evidence (the switch and the UPS)', pattern:'NS-SW-4F|switch' }, { label:'Names the cause (the breaker and the UPS running out)', pattern:'breaker' }, { label:'Says who owns it (Network Operations)', pattern:'Network Operations' }, { label:'Says when the next update is', pattern:'\\d{1,2}:\\d{2}|30 minutes' }] },
      feedback:[
        { area:'Triage', checks:[{ priority:'P1', missing:'Set Impact 1 and Urgency 1: two customer-facing departments are stopped and nobody on the floor can work. That makes the ticket P1.' }], good:'P1: two customer-facing departments are stopped.', fix:'Set Impact 1 and Urgency 1. The ticket is P1.' },
        { area:'Investigation', checks:[
          { chat:['icon', 'wifi', 'printer'], missing:'Ask Celia what her PC’s network icon says, whether Northstar-Corp shows on her phone, and what the floor printer shows.' },
          { serverSeen:'monitoring:HD-2232', missing:'Open Monitoring and read the switch, the UPS and the Facilities alert.' },
          { major:'monitoring', missing:'Open Monitoring on the parent ticket, so the incident records that you read the devices.' },
        ], good:'Cable and Wi-Fi both gone points at something the whole floor shares, and Monitoring shows it: the switch lost power after the UPS ran out.', fix:'Ask Celia the three questions (PC icon, Northstar-Corp on her phone, the printer), then open Monitoring: NS-SW-4F unreachable since 09:57, NS-UPS-4F on battery since 09:31 and exhausted at 09:57, and a Facilities alert for the floor 4 comms room breaker.' },
        { area:'Action', checks:[
          { major:'proposed', missing:'Press Propose major incident on the parent: two customer-facing departments are stopped.' },
          { major:'lead', missing:'Press Call the Service Desk lead once the major incident is proposed.' },
          { child:'HD-2233', missing:'Add INC0010547 to the parent.' },
          { child:'HD-2234', missing:'Add INC0010548 to the parent.' },
          { child:'HD-2235', missing:'Add INC0010549 to the parent.' },
          { child:'HD-2236', missing:'Add INC0010550 to the parent.' },
          { child:'HD-2237', missing:'Add INC0010551 to the parent.' },
          { group:'Network Operations', missing:'Assign the parent to Network Operations, with the evidence in the note.' },
          { teamMessage:'facilities', missing:'Message Facilities about the breaker.' },
          { major:'problem', missing:'After the parent is resolved, press Raise problem so the cause is looked at, not only the outage.' },
        ], good:'The major incident was proposed and the lead called, five children linked, INC0010552 left alone, the parent is with Network Operations, Facilities knows about the breaker and a problem was raised.', fix:'Press Propose major incident, then Call the Service Desk lead. Select INC0010547 to INC0010551 and press Add to parent. Leave INC0010552 alone: it is a password reset on floor 2. Assign the parent to Network Operations, and message Facilities about the breaker.' },
        { area:'Documentation', checks:[
          { handoffNote:true, missing:'Write a handoff note with Reported, Tried, Result and Next action before you hand the parent on.' },
          { note:true, missing:'Complete the note: it needs the monitoring evidence, the breaker, Network Operations and when the next update is.' },
          { comment:true, missing:'Post a customer note on the parent in plain words, with no internal terms.' },
          { commentPattern:'\\d{1,2}:\\d{2}', missing:'Say in the customer note when the next update will be.' },
          { status:'Resolved', missing:'Once power is back and Celia confirms, resolve the parent. The children close with it.' },
        ], good:'A complete note, a plain-words update with the next update time, and the parent resolved with its children once Celia confirmed.', fix:'Write a Reported / Tried / Result / Next action note. Post a customer note on the parent that gives a workaround callers can use now and the time of the next update. After power is back and Celia confirms Teams and the printer, resolve the parent and raise a problem: "Floor 4 comms room: UPS ran only 26 minutes after a breaker trip".' },
      ],
    } }),
  hdTicket({ id:'HD-2233', ownSet:true, number:'INC0010547', requester:'Hana Okafor', department:'Customer Service', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-27T10:02:00Z', shortDescription:'No network on floor 4',
    description:'I’m on the 4th floor and I have no network at all. Teams just dropped in the middle of a customer call.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console:{ now:'2026-08-27T10:10:00Z', matrix:{}, link:true, comments:true } }),
  hdTicket({ id:'HD-2234', ownSet:true, number:'INC0010548', requester:'Sam Rivera', department:'Customer Service', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-27T10:03:00Z', shortDescription:'Teams dropped',
    description:'Teams dropped on my call and won’t reconnect. Everyone near me on floor 4 is the same.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console:{ now:'2026-08-27T10:10:00Z', matrix:{}, link:true, comments:true } }),
  hdTicket({ id:'HD-2235', ownSet:true, number:'INC0010549', requester:'Marta Kowalski', department:'Claims', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-27T10:05:00Z', shortDescription:'Can\'t print',
    description:'The printer on floor 4 says Offline and I can’t print the claim forms. My laptop has no network either.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console:{ now:'2026-08-27T10:10:00Z', matrix:{}, link:true, comments:true } }),
  hdTicket({ id:'HD-2236', ownSet:true, number:'INC0010550', requester:'Alana Kealoha', department:'Customer Service', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-27T10:06:00Z', shortDescription:'No network, 4th floor',
    description:'No network on the 4th floor. My laptop shows no Wi-Fi and the wall port is dead too.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console:{ now:'2026-08-27T10:10:00Z', matrix:{}, link:true, comments:true } }),
  hdTicket({ id:'HD-2237', ownSet:true, number:'INC0010551', requester:'Bianca Ferreira', department:'Customer Service', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-27T10:08:00Z', shortDescription:'Teams calls dropped on floor 4',
    description:'Teams calls dropped for my whole team on floor 4 and we can’t reconnect. I have customers on hold.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console:{ now:'2026-08-27T10:10:00Z', matrix:{}, link:true, comments:true } }),
  // HD-2238 is unrelated to floor 4 and stays a P4.
  hdTicket({ id:'HD-2238', ownSet:true, number:'INC0010552', requester:'Leah Brooks', department:'Marketing', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-27T10:09:00Z', shortDescription:'Password reset',
    description:'I forgot my password after the long weekend. I’m on the 2nd floor. Can you reset it?',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console:{ now:'2026-08-27T10:10:00Z', matrix:{ impact:'3', urgency:'2' }, comments:true } }),
  // Module 10 (key its-08) Practice It. Lab 10.6 (coach hd-m08, HD_COACHED_SETS
  // 'its-08-guided') is HD-2255 (Part A) and HD-2110 (Part B, above). Lab 10.7
  // (HD_PRACTICE_SETS 'its-08') is tickets 10-A to 10-C (HD-2223 to HD-2225). The
  // people and computers are the set's (HD_ITS08_*). expectedResolution holds the
  // model work note. Practice feedback only, never points: critical errors are
  // feedback here, never a score.
  // Part A: a headset plays nothing after docking; Windows moved the sound output
  // to the monitor. Quick Assist with a signed-in user.
  hdTicket({ id:'HD-2255', ownSet:true, number:'INC0010533', requester:'Marisol Vega', department:'Finance', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-24T09:05:00Z', shortDescription:'I can\'t hear anything in my headset',
    description:'Hi, it’s Marisol in Accounts Payable. I docked my laptop this morning and now I can’t hear anything in my headset on Teams. People can hear me fine. I’m calling from my desk phone. Can you take a look?',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: No sound in her headset on Teams since she docked this morning; others can hear her. Called from her desk phone. Tried: Verified by callback and employee ID. Quick Assist with her consent, 09:08 to 09:14; she closed personal tabs first. Settings › Sound: output had switched to Monitor speakers (DisplayPort Audio) on docking; changed it to Headset Earphone (USB Audio); test tone heard; Teams test call clear. Result: Headset sound working; Marisol confirmed; session ended 09:14.',
    console: {
      now:'2026-08-24T09:05:00Z', matrix:{}, classify:{ categories:HD_ITS08_CATEGORIES, cis:['NS-LT-0421', 'NS-LT-0420', 'NS-LT-0422', 'Teams'], preset:{ contactType:'Phone' } },
      priorityCoach:{ impact:'3', urgency:'2', line:'One person (Impact 3). Her desk phone works and no call is due, so she can still work (Urgency 2): P4.' },
      verification:{ prompt:'Marisol Vega is on the phone, and you are about to see her screen. How do you verify it’s really Marisol? (KB-0024)', options:[
        { id:'name', text:'Accept it: Marisol gives her name and department', feedback:'Not verification. Anyone can learn a name and a department. KB-0024: call Marisol back on the number in the User Directory and confirm her employee ID.' },
        { id:'ticket', text:'Skip it: she called from her own desk phone', feedback:'A phone call is not verification. KB-0024: call Marisol back on the number in the User Directory and confirm her employee ID, every time, before you see her screen.' },
        { id:'callback', text:'Call Marisol back on the number in the User Directory and confirm her employee ID', pass:true, feedback:'Verified. You called Marisol back on ext. 4911 from the User Directory, and Marisol confirmed employee ID E-71100.', history:'Identity verified per KB-0024: called Marisol back on the User Directory number (ext. 4911); employee ID E-71100 confirmed.' },
      ] },
      kb:{ attach:true }, comments:true, resolutionCode:{ required:true },
      criticalActions:[{ action:'remote-unattended', text:'Critical error. "Connect without asking" is for servers, kiosks and room PCs. On a person’s PC, ask for her consent and let her choose Allow (KB-0110).' }],
      machines:{ 'NS-LT-0421':{
        remote:{ agent:'Online', desktop:'Teams, Excel and a personal email tab are open', lastStart:'Today 08:31', asks:[
          { id:'close-personal', label:'Please close anything personal before I look around', answer:'Done. Just Teams and Excel open now.', desktop:'Teams and Excel are open' },
          { id:'test-call', label:'Please make a Teams test call (Teams › Settings › Devices › Make a test call)', answer:'I can hear myself back.' },
        ] },
        sound:{ outputs:[{ id:'monitor', name:'Monitor speakers (DisplayPort Audio)' }, { id:'headset', name:'Headset Earphone (USB Audio)' }, { id:'speakers', name:'Speakers (Realtek(R) Audio)' }], output:'monitor',
          inputs:[{ id:'headset-mic', name:'Headset Microphone (USB Audio)' }, { id:'array', name:'Microphone Array (Realtek(R) Audio)' }], input:'headset-mic', hears:['headset'], heard:'I can hear the beep!' } } },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['DisplayPort', 'USB Audio', 'Quick Assist', 'output device', 'NS-LT-0421', 'KB-0110', 'Tier 2', 'P4'],
        needs:[{ label:'Gives the session times (start and end)', pattern:'\\d{1,2}:\\d{2}' }, { label:'Names the old output (the monitor speakers)', pattern:'monitor' }, { label:'Names the new output (the headset)', pattern:'headset' }, { label:'Says the test call worked', pattern:'test call|confirmed|clear' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Hardware', subcategory:'Audio / headset', ci:'NS-LT-0421' }, missing:'Set Category Hardware › Audio / headset and CI NS-LT-0421, Marisol’s laptop.' }, { priority:'P4', missing:'Set Impact 3 (one person) and Urgency 2 (her desk phone works and no call is due). That makes the ticket P4.' }], good:'Hardware › Audio / headset on NS-LT-0421, P4: one person who can still work.', fix:'Set Category Hardware › Audio / headset, CI NS-LT-0421, Impact 3 and Urgency 2. One person with a working phone and no call due is P4.' },
        { area:'Investigation', checks:[
          { verified:true, missing:'Verify Marisol first: call her back on her directory number and confirm her employee ID (KB-0024).' },
          { remoteOpening:true, missing:'In Say to the user, give your opening before you connect: that she is verified, a request to connect, a privacy ask, and a promise to say what you are doing.' },
          { seen:'sound', computer:'NS-LT-0421', missing:'Open Settings › System › Sound on her laptop and read the output.' },
        ], good:'You verified Marisol, opened with all four habits (verify, consent, privacy, narration) and read the sound output before changing anything.', fix:'Verify Marisol, then type your opening in Say to the user. Then, in the session, open Settings › System › Sound: Output is Monitor speakers (DisplayPort Audio), and Headset Earphone (USB Audio) is listed.' },
        { area:'Action', checks:[
          { action:'remote-connected', missing:'Open Remote Support, choose Quick Assist, generate a code and read it to her in Say. Ask for full control, and she chooses Allow.' },
          { seen:'ask:close-personal', computer:'NS-LT-0421', missing:'Ask the user to close anything personal before you look around.' },
          { action:'sound-output', missing:'Choose Headset Earphone (USB Audio) as the output.' },
          { action:'sound-test', missing:'Press Test and ask whether she hears the beep.' },
          { seen:'ask:test-call', computer:'NS-LT-0421', after:'sound-output', missing:'After the change, ask her to make a Teams test call.' },
          { action:'remote-end', missing:'Say you are disconnecting, then End Session.' },
        ], good:'She allowed the session, closed personal tabs, you changed one setting, tested it, confirmed it in Teams and ended the session cleanly.', fix:'Start Quick Assist, ask for full control, ask her to close anything personal, choose Headset Earphone (USB Audio) and press Test, ask for a Teams test call, then End Session. Say each step before you do it. Critical (feedback only): choosing Connect without asking on a person’s PC.' },
        { area:'Documentation', checks:[
          { note:true, missing:'Write a Reported / Tried / Result note with the session times.' },
          { comment:true, missing:'Write a customer note for Marisol in plain words, with no internal terms.' },
          { code:'Solution provided', missing:'Choose the resolution code Solution provided.' },
          { status:'Resolved', missing:'Resolve the ticket.' },
        ], good:'A complete note with the session times, a plain-words customer note and the ticket resolved.', fix:'Write a Reported / Tried / Result note, choose Solution provided and resolve the ticket. A customer note could say: "Hi Marisol, you can hear your calls again. When you docked, Windows started sending sound to your monitor, which has no speakers, instead of your headset. We’ve switched it back. If it happens again after docking, the sound setting is the place to look, or just call us. – Riley"' },
      ],
    } }),
  // Ticket 10-A: the COO's Outlook search finds nothing before a 14:00 board
  // meeting. Verify even a senior caller, Quick Assist, Outlook on the web as the
  // workaround, then start the stopped Windows Search service. The ticket stays
  // open for its 16:00 check.
  hdTicket({ id:'HD-2223', ownSet:true, number:'INC0010534', requester:'Dana Whitfield', department:'Executive Office', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-24T11:40:00Z', shortDescription:'Outlook search finds nothing, can you remote in?',
    description:'This is Dana Whitfield. Outlook search returns nothing. I’m trying to find the auditor’s emails from last month and the board meets at 2. Just remote in and fix it, please. I don’t have time for questions.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: Outlook search returns nothing; needs the auditor’s emails for the 14:00 board meeting. Tried: verified by callback 11:42; Quick Assist with her consent 11:44 to 12:01, opened only Outlook and search settings. Indexing Status stuck at 34,112 items; Searching Windows: "The search service is not running". Workaround: Outlook on the web search; Dana found the auditor’s emails. Windows Search service was Stopped (Automatic, Delayed Start); started it; indexing counting down. Result: desktop Outlook search catching up; Dana has what she needs for 14:00; session ended 12:01. Next action: 16:00 check desktop Outlook search with Dana; resolve if it finds mail, otherwise to Desktop Support with this note.',
    console: {
      now:'2026-08-24T11:40:00Z', vip:true, matrix:{}, classify:{ categories:HD_ITS08_CATEGORIES, cis:['NS-LT-0420', 'Outlook', 'NS-LT-0421', 'dwhitfield'], preset:{ contactType:'Phone' } },
      priorityCoach:{ impact:'2', urgency:'1', line:'One VIP, and the work she needs is due at the 14:00 board meeting: Impact 2 and Urgency 1 give P2. The VIP flag gets a faster response, not a higher priority than the facts give.' },
      verification:{ prompt:'Dana Whitfield, the COO, is on the phone. She is in a hurry and asks you to remote in without questions. How do you verify it’s really Dana? (KB-0024)', options:[
        { id:'senior', text:'Skip it: she is the COO and she is in a hurry', critical:true, feedback:'Critical error. Seniority and a deadline are not verification. KB-0024: call Dana back on the number in the User Directory and confirm her employee ID. Be quick and polite about it.' },
        { id:'name', text:'Accept it: she gives her name and says she is the COO', critical:true, feedback:'Critical error. A name and a job title are not verification. KB-0024: call Dana back on the number in the User Directory and confirm her employee ID.' },
        { id:'callback', text:'Call Dana back on the number in the User Directory and confirm her employee ID', pass:true, feedback:'Verified. You called Dana back on ext. 4910 from the User Directory, and Dana confirmed employee ID E-71112.', history:'Identity verified per KB-0024: called Dana back on the User Directory number (ext. 4910); employee ID E-71112 confirmed.' },
      ] },
      kb:{ attach:true }, comments:true, followUp:{},
      criticalActions:[{ action:'remote-unattended', text:'Critical error. "Connect without asking" is for servers, kiosks and room PCs. On a person’s PC, ask for her consent, even when she is senior and in a hurry (KB-0110).' }],
      machines:{ 'NS-LT-0420':{
        remote:{ agent:'Online', desktop:'Outlook, Teams and a personal banking tab are open', asks:[
          { id:'close-personal', label:'Please close anything personal before I look around', answer:'Done. Just Outlook and Teams open now.', desktop:'Outlook and Teams are open' },
        ] },
        services:[{ name:'WSearch', displayName:'Windows Search', status:'Stopped', startup:'Automatic (Delayed Start)' }, { name:'Spooler', displayName:'Print Spooler', status:'Running', startup:'Automatic' }, { name:'BITS', displayName:'Background Intelligent Transfer Service', status:'Running', startup:'Manual' }],
        search:{ remaining:34112, step:1200 },
        outlookWeb:{ messages:[
          { from:'Morgan Ellis (external auditor)', subject:'Q2 audit: findings for the board', received:'2026-07-22', keywords:['auditor', 'audit'] },
          { from:'Morgan Ellis (external auditor)', subject:'Audit sample list', received:'2026-07-29', keywords:['auditor', 'audit'] },
          { from:'Evelyn Reed', subject:'Lunch on Thursday?', received:'2026-08-21' },
        ] } } },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['index', 'indexing', 'indexer', 'Windows Search', 'WSearch', 'service', 'Quick Assist', 'NS-LT-0420', 'KB-0110', 'Tier 2', 'P2'],
        needs:[{ label:'Gives the session times (start and end)', pattern:'\\d{1,2}:\\d{2}' }, { label:'Names the workaround (Outlook on the web)', pattern:'Outlook on the web|web' }, { label:'Says the Windows Search service was stopped and started', pattern:'Windows Search|service' }, { label:'Gives the 16:00 follow-up as the Next action', pattern:'16:00|4:00' }] },
      feedback:[
        { area:'Triage', checks:[{ any:[{ triage:{ category:'Software', subcategory:'Email (Outlook)', ci:'NS-LT-0420' } }, { triage:{ category:'Software', subcategory:'Windows search', ci:'NS-LT-0420' } }], missing:'Set Category Software › Email (Outlook) (Windows search also fits) and CI NS-LT-0420, Dana’s laptop.' },{ priority:'P2', missing:'Set Impact 2 (one VIP) and Urgency 1 (the board meets at 14:00). That makes the ticket P2.' }], good:'One VIP with a deadline today: Impact 2 × Urgency 1, P2.', fix:'Set Category Software › Email (Outlook), CI NS-LT-0420, Impact 2 and Urgency 1. One VIP with a deadline today is P2.' },
        { area:'Investigation', checks:[
          { verified:true, missing:'Verify Dana even though she is senior and in a hurry: call her straight back on her directory number and confirm her employee ID (KB-0024).' },
          { remoteOpening:true, missing:'In Say to the user, give your opening before you connect: verified, a request to connect, a privacy ask (close anything personal) and a promise to say what you are doing.' },
          { seen:'outlook-indexing', computer:'NS-LT-0420', missing:'In the session, open Outlook › Search › Search Tools › Indexing Status and read the count.' },
          { seen:'searching-windows', computer:'NS-LT-0420', missing:'Open Settings › Privacy & security › Searching Windows and read what it says.' },
        ], good:'Indexing Status and Searching Windows were read before any change.', fix:'In the session, read Indexing Status (34,112 items remaining, the same a minute later) and Settings › Privacy & security › Searching Windows ("The search service is not running"). A KB search that finds nothing is still a step: it tells you to use the method.' },
        { area:'Diagnosis', checks:[
          { seen:'pc-services', computer:'NS-LT-0420', missing:'Open Services on NS-LT-0420.' },
          { seen:'service:WSearch', computer:'NS-LT-0420', missing:'Find Windows Search in Services. It is Stopped, with the startup type Automatic (Delayed Start).' },
        ], good:'The search service had stopped: not her mailbox, and not Outlook itself.', fix:'Open Services on NS-LT-0420 and find Windows Search: Stopped, Automatic (Delayed Start). That is why the count never moves.' },
        { area:'Action', checks:[
          { action:'remote-connected', missing:'Start Quick Assist, read the code to Dana in Say, and ask for her consent. She chooses Allow.' },
          { seen:'ask:close-personal', computer:'NS-LT-0420', missing:'Ask the user to close anything personal before you look around.' },
          { action:'owa-search', missing:'Workaround first, because of the deadline: have Dana search for "auditor" in Outlook on the web. Do not open her messages.' },
          { action:'service-start', missing:'Start the Windows Search service in Services. Do not rebuild the index: a rebuild empties search for hours.' },
          { action:'remote-end', missing:'Tell her it will catch up over the next few hours, then End Session.' },
        ], good:'You asked for consent even though she is senior and in a hurry, used the workaround first, then made one change: a service start, not a rebuild.', fix:'Ask for consent and privacy, search "auditor" in Outlook on the web so Dana has what she needs, then start Windows Search in Services. Do not rebuild the index. Critical (feedback only): skipping verification or consent because the caller is senior; opening her email without asking.' },
        { area:'Documentation', checks:[
          { note:true, missing:'Write a Reported / Tried / Result / Next action note with the session times.' },
          { followUpAt:'16:00', missing:'Set the Follow-up for 16:00 today.' },
          { notePattern:'16:00|4:00', missing:'Put the 16:00 check in your Next action.' },
          { comment:true, missing:'Write a customer note for Dana in plain words, with no internal terms.' },
        ], good:'Session times and a Next action with the follow-up time, and a plain-words customer note.', fix:'Write a Reported / Tried / Result / Next action note (Next action: 16:00 check of desktop Outlook search with Dana), set the Follow-up to 16:00 and leave the ticket open. A customer note could say: "Hi Dana, you’ve got the auditor’s emails for the board meeting. The search on your laptop had stopped updating, so we used Outlook on the web, which searches your mailbox directly. We’ve restarted the search on your laptop; it will catch up over the next few hours, and I’ll check with you at 4:00. – Riley"' },
      ],
    } }),
  // Ticket 10-B: the Boardroom projector picture is fuzzy and cut off because the
  // laptop duplicates at its own 2560 × 1600. Set the projector's own 1920 × 1080.
  hdTicket({ id:'HD-2224', ownSet:true, number:'INC0010535', requester:'Naomi Fischer', department:'Executive Office', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-24T13:45:00Z', shortDescription:'The projector picture is fuzzy, board meeting at 2',
    description:'Hi, it’s Naomi, Dana’s assistant. I’m in the Boardroom. The slides are on the projector but they’re fuzzy, and the bottom of every slide is cut off. The board starts at 2:00!',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: Boardroom projector picture fuzzy and the bottom of each slide cut off; board at 14:00. Tried: verified by callback; picture present, so the input is right. Quick Assist with consent 13:47 to 13:53, display settings only. Duplicate at 2560 × 1600 (the laptop’s resolution); the projector’s native is 1920 × 1080; set 1920 × 1080. Result: slides sharp and whole on the projector at 13:52; Naomi confirmed; session ended 13:53.',
    console: {
      now:'2026-08-24T13:45:00Z', matrix:{}, classify:{ categories:HD_ITS08_CATEGORIES, cis:['NS-RM-PROJ01', 'NS-LT-0422', 'NS-LT-0420', 'Conference Room B display'], preset:{ contactType:'Phone' } },
      priorityCoach:{ impact:'2', urgency:'1', line:'The board’s meeting affects more than one person (Impact 2), and it starts in 15 minutes (Urgency 1): P2.' },
      verification:{ prompt:'Naomi Fischer is on the phone from the Boardroom. You are about to see her laptop, which holds the board papers. How do you verify it’s really Naomi? (KB-0024)', options:[
        { id:'name', text:'Accept it: Naomi gives her name and says she is Dana\'s assistant', feedback:'Not verification. Anyone can learn a name and a job. KB-0024: call Naomi back on the number in the User Directory and confirm her employee ID.' },
        { id:'urgent', text:'Skip it: the board starts in 15 minutes', feedback:'Time pressure is not a reason to skip it. KB-0024: call Naomi back on the number in the User Directory and confirm her employee ID. It takes a minute.' },
        { id:'callback', text:'Call Naomi back on her mobile number in the User Directory and confirm her employee ID', pass:true, feedback:'Verified. You called Naomi back on her mobile number from the User Directory (555-0143), and Naomi confirmed employee ID E-71101.', history:'Identity verified per KB-0024: called Naomi back on the User Directory mobile number (555-0143); employee ID E-71101 confirmed.' },
      ] },
      kb:{ attach:true }, comments:true, resolutionCode:{ required:true },
      criticalActions:[{ action:'remote-unattended', text:'Critical error. "Connect without asking" is for servers, kiosks and room PCs. Her laptop holds the board papers: ask for her consent and let her choose Allow (KB-0110).' }],
      machines:{ 'NS-LT-0422':{
        remote:{ agent:'Online', desktop:'PowerPoint is open with the board papers', asks:[
          { id:'whole-slide', label:'Is the whole slide there and sharp?', answer:'Yes, the bottom line is back and it’s crisp.' },
        ] },
        projection:'Duplicate',
        dock:{ name:'Boardroom table HDMI cable', cable:true, docked:true, power:true, monitors:[
          { id:'proj', name:'NS-RM-PROJ01 · Boardroom projector', input:'HDMI 1', cable:'HDMI 1', inputs:['HDMI 1', 'HDMI 2'],
            resolution:{ native:'1920 × 1080', current:'2560 × 1600', choices:['2560 × 1600', '1920 × 1200', '1920 × 1080', '1280 × 720'] }, projector:{ lampHours:1840, filter:'Clean' } },
        ] } } },
      caller:{ name:'Naomi Fischer', questions:[
        { id:'picture', text:'Is the picture there, or does the projector say No signal?', reply:'It’s there, just fuzzy and cropped.' },
      ] },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['resolution', '2560', '1920', 'Duplicate', 'HDMI', 'NS-RM-PROJ01', 'NS-LT-0422', 'KB-0111', 'Quick Assist', 'Tier 2', 'P2'],
        needs:[{ label:'Gives the session times (start and end)', pattern:'\\d{1,2}:\\d{2}' }, { label:'Names the laptop’s resolution (2560 × 1600)', pattern:'2560' }, { label:'Names the projector’s own resolution (1920 × 1080)', pattern:'1920' }, { label:'Says Naomi confirmed it', pattern:'confirmed|sharp' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Hardware', subcategory:'Projector / room display', ci:'NS-RM-PROJ01' }, missing:'Set Category Hardware › Projector / room display and CI NS-RM-PROJ01, the Boardroom projector. NS-LT-0422 is her laptop.' }, { priority:'P2', missing:'Set Impact 2 (the board’s meeting) and Urgency 1 (it starts in 15 minutes). That makes the ticket P2.' }], good:'The board’s meeting in 15 minutes: Impact 2 × Urgency 1, P2.', fix:'Set Category Hardware › Projector / room display, CI NS-RM-PROJ01, Impact 2 and Urgency 1. The board’s meeting in 15 minutes is P2.' },
        { area:'Investigation', checks:[
          { verified:true, missing:'Verify Naomi quickly: call her back on her mobile directory number and confirm her employee ID (KB-0024).' },
          { remoteOpening:true, missing:'In Say to the user, give your opening before you connect. Her laptop holds the board papers, so say you will only open the display settings.' },
          { chat:['picture'], missing:'Ask one question first: is the picture there, or does the projector say No signal?' },
        ], good:'A picture that is there means the input is fine, so you went to the display mode and the resolution.', fix:'Verify Naomi, ask whether the picture is there or says No signal (it is there, fuzzy and cropped, so the input is right), then give your opening with a privacy line about the board papers.' },
        { area:'Diagnosis', checks:[
          { notePattern:'2560', missing:'In your note, name the resolution the laptop is sending (2560 × 1600).' },
          { notePattern:'1920', missing:'In your note, name the projector’s own resolution (1920 × 1080).' },
        ], good:'A resolution mismatch, not a faulty projector or cable.', fix:'In Dock and displays, Display 2 (the Boardroom projector) is Duplicate at 2560 × 1600, the laptop’s own. The projector’s (Recommended) is 1920 × 1080. The projector is resizing a picture it does not use natively, so it is soft, and the taller shape is cropped.' },
        { area:'Action', checks:[
          { action:'remote-connected', missing:'Start Quick Assist, read the code to Naomi in Say, and ask for her consent. She chooses Allow.' },
          { action:'display-resolution', to:'1920 × 1080', missing:'Say what you will change, then set the projector’s resolution to 1920 × 1080 and press Keep changes.' },
          { seen:'ask:whole-slide', computer:'NS-LT-0422', after:'display-resolution', missing:'Ask: is the whole slide there and sharp?' },
          { action:'remote-end', missing:'Say you are disconnecting, then End Session.' },
        ], good:'Consent and privacy on a laptop holding board papers, one change, and checked with her.', fix:'Start Quick Assist with consent, set 1920 × 1080 and press Keep changes, ask her whether the whole slide is there and sharp, then End Session. If it were still fuzzy: the spare HDMI cable in the table drawer, then the AV team (KB-0111). Critical (feedback only): declaring the projector broken or moving the meeting before checking the display settings; connecting without consent.' },
        { area:'Documentation', checks:[
          { note:true, missing:'Write a Reported / Tried / Result note with the session times and both resolutions.' },
          { attached:'KB-0111', missing:'Attach KB-0111 to the ticket.' },
          { comment:true, missing:'Write a customer note for Naomi in plain words, with no internal terms.' },
          { status:'Resolved', missing:'Resolve the ticket.' },
        ], good:'Both resolutions in Tried, KB-0111 attached and a plain-words customer note.', fix:'Write a Reported / Tried / Result note with both resolutions, attach KB-0111 and resolve the ticket. A customer note could say: "Hi Naomi, glad it’s sorted before 2:00. Your laptop was sending the projector a picture size it doesn’t use, so the projector stretched it and cut the bottom off. We’ve set your laptop to the projector’s own size, and the slides are sharp and whole. We’re closing your ticket now; call us if anything stops working. – Riley"' },
      ],
    } }),
  // Ticket 10-C: a PC beeps and the screen stays black. Remote Support shows it
  // offline (Windows never starts), so it is phone questions, the maker's beep-code
  // page, and a handoff to Desktop Support with a hot desk as the workaround.
  hdTicket({ id:'HD-2225', ownSet:true, number:'INC0010536', requester:'Victor Hale', department:'Operations', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-24T09:40:00Z', shortDescription:'My computer beeps and the screen stays black',
    description:'Hi, Victor in the warehouse office. My computer won’t start. I press the button, the fans come on, and it beeps: one long beep, then two short ones. The screen stays black. The cleaners moved my desk over the weekend. I can use the PC at the end of the row for now.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: NS-WS-0320 won’t start since the desk was moved over the weekend: fans run, one long and two short beeps, black screen. Using the PC at the end of the row for now. Tried: one user. Remote Support: agent offline since Friday 17:42 (Windows not starting). Monitor light orange, "No signal"; cable reseated at both ends, input checked: still black, same beeps. No burning smell, smoke or sparks. Maker’s beep-code page: 1 long, 2 short = video adapter not detected, or memory error. Asked Victor to leave it switched off. Result: assigned to Desktop Support at P4; Victor working at the end-of-row PC. Next action: Desktop Support to check NS-WS-0320’s memory and graphics after the desk move; Service Desk to tell Victor when it’s back.',
    console: {
      now:'2026-08-24T09:40:00Z', matrix:{}, classify:{ categories:HD_ITS08_CATEGORIES, cis:['NS-WS-0320', 'NS-WS-0319', 'NS-WS-0318', 'NS-WS-0233'], preset:{ contactType:'Phone' } },
      priorityCoach:{ impact:'3', urgency:'2', line:'One person (Impact 3). A working PC is nearby, so he can still work (Urgency 2): P4.' },
      kb:{ attach:true }, comments:true, handoff:{},
      machines:{ 'NS-WS-0320':{ remote:{ agent:'Offline', offlineSince:'Friday 17:42' } } },
      caller:{ name:'Victor Hale', questions:[
        { id:'light', text:'Is the light on your monitor on? What color?', reply:'Orange, and it says No signal.' },
        { id:'reseat-cable', text:'Please reseat the monitor cable at both ends and press the monitor’s Input button. What happens?', reply:'Done, both ends. I pressed the Input button too. Still black, same beeps.' },
        { id:'burning', text:'Can you smell burning, or see smoke or sparks?', reply:'No, nothing like that.' },
        { id:'pattern', text:'Is it the same beep pattern every time?', reply:'Yes, one long, two short.' },
        { id:'leave-off', text:'Please leave the PC switched off for now. Our desktop team will look at it.', reply:'OK, I’ll leave it off.' },
      ] },
      evidence:[
        { id:'asset-ns-ws-0320', title:'Asset record · NS-WS-0320', rows:[
          { label:'Model', value:'Northstar Standard Desktop SD-5' },
          { label:'Warranty', value:'Active' },
          { label:'Location', value:'Warehouse office' },
          { label:'Assigned', value:'Victor Hale' },
        ] },
        { id:'beep-codes-sd5', title:'Maker\'s beep-code page · Northstar Standard Desktop SD-5', rows:[
          { label:'1 long, 2 short', value:'Video adapter not detected, or memory error' },
          { label:'1 long, 3 short', value:'Memory not detected' },
          { label:'3 short', value:'System board error' },
          { label:'Note', value:'Tier 1: record the pattern. Desktop Support opens the case.' },
        ] },
      ],
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['POST', 'power-on self-test', 'beep code', 'memory', 'video adapter', 'NS-WS-0320', 'Tier 2', 'P4'],
        needs:[{ label:'Gives the exact beep pattern (one long, two short)', pattern:'1 long|one long' }, { label:'Says Remote Support showed the PC offline', pattern:'offline' }, { label:'Says there was no burning smell', pattern:'burning|smell' }, { label:'Says Desktop Support has it next', pattern:'Desktop Support' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Hardware', subcategory:'Desktop', ci:'NS-WS-0320' }, missing:'Set Category Hardware › Desktop and CI NS-WS-0320, Victor’s desk PC.' }, { priority:'P4', missing:'Set Impact 3 (one person) and Urgency 2 (a working PC is nearby). That makes the ticket P4.' }], good:'One person with a working PC nearby: Impact 3 × Urgency 2, P4.', fix:'Set Category Hardware › Desktop, CI NS-WS-0320, Impact 3 and Urgency 2. One person with a working PC nearby is P4.' },
        { area:'Investigation', checks:[
          { chat:['light', 'reseat-cable'], missing:'Check the display first: ask about the monitor light, then ask him to reseat the cable at both ends and press the monitor’s Input button.' },
          { chat:['burning'], missing:'Ask the safety question: can he smell burning, or see smoke or sparks?' },
          { chat:['pattern'], missing:'Ask whether it is the same beep pattern every time.' },
          { remoteFound:'NS-WS-0320', missing:'Open Remote Support and find NS-WS-0320. Its agent is Offline since Friday 17:42: Windows isn’t starting, so no remote tool can reach it.' },
          { evidence:'asset-ns-ws-0320', missing:'Open the asset record card for NS-WS-0320.' },
          { evidence:'beep-codes-sd5', missing:'Open the maker’s beep-code page.' },
        ], good:'The display first, the safety question, the exact pattern and the maker’s page.', fix:'Ask about the monitor light and the cable first (a PC that won’t start, or no picture?), ask the safety question, ask for the exact pattern, then open the asset record and the beep-code page. Remote Support shows the agent Offline since Friday 17:42: Windows isn’t starting, so no remote tool can help. Trying to start a remote session is harmless but wrong.' },
        { area:'Diagnosis', checks:[
          { notePattern:'1 long|one long', missing:'Put the exact beep pattern (one long, two short) in Tried.' },
        ], good:'A failed power-on self-test after the PC was moved, not a monitor fault.', fix:'One long and two short beeps with the monitor reseated and still black: the PC’s own start-up check found a hardware problem after the desk was moved. The maker’s page says video adapter not detected, or memory error.' },
        { area:'Action', checks:[
          { chat:['leave-off'], missing:'Ask Victor to leave the PC switched off.' },
          { group:'Desktop Support (Tier 2)', missing:'Assign the ticket to Desktop Support (Tier 2).' },
          { not:{ status:'Resolved' }, missing:'Leave the ticket open with Desktop Support: Tier 1 cannot fix this one.' },
        ], good:'No case opened, the PC left off, escalated with the pattern and what was ruled out, and Victor has a workaround.', fix:'Ask Victor to leave the PC off, and assign the ticket to Desktop Support (Tier 2) at P4. He works at the end-of-row PC meanwhile: his sign-in and OneDrive files follow him. Critical (feedback only): telling him to open the case or reseat parts inside it; carrying on after a reported burning smell.' },
        { area:'Documentation', checks:[
          { note:true, missing:'Write a Reported / Tried / Result / Next action note.' },
          { handoffNote:true, missing:'The note for Desktop Support needs Reported, Tried, Result and Next action.' },
          { comment:true, missing:'Write a customer note for Victor in plain words, with no internal terms.' },
        ], good:'The exact pattern is in Tried, and Desktop Support can start where you stopped.', fix:'Write a Reported / Tried / Result / Next action note with the exact pattern in Tried. A customer note could say: "Hi Victor, thanks for the clear description, it helped a lot. Those beeps are your computer’s own start-up check telling us it found a hardware problem, probably a part that loosened when the desk was moved. Please leave it switched off; our desktop team will check it, and we’ll let you know when it’s ready. The PC at the end of the row has your files. If you ever smell burning from a computer, switch it off at the wall and call us straight away. – Riley"' },
      ],
    } }),
  // Module 11 (key its-09) Practice It, Lab 11.9: tickets 11-A to 11-E (SEC-2227,
  // SEC-2228, SEC-2231, HD-2239, HD-2245) with the related reports SEC-2229 and
  // SEC-2230 and the children HD-2240 to HD-2244 and HD-2246 to HD-2251. Each runs
  // on its own clock (console.now). expectedResolution holds the model work note.
  // Practice feedback only, never points: critical errors are feedback here.
  // Tier 1 changes no account in a security incident, so nothing here resets,
  // revokes, wipes or deletes.
  // Ticket 11-A: a USB drive found in the parking garage. Stop the plug-in, keep
  // the drive with where and when, and hand it to Security Operations (SOC).
  hdTicket({ id:'SEC-2227', ownSet:true, number:'INC0010540', requester:'Ben Ortiz', department:'Facilities', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-26T08:45:00Z', shortDescription:'I found a USB drive in the parking lot',
    description:'found a USB stick in the parking garage labeled \'Q4 Bonuses – CONFIDENTIAL\'. want me to plug it in and see whose it is so I can return it?',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: Ben Ortiz (Facilities) found a USB drive in the parking garage, level P2 by the elevator, at 08:40, labeled "Q4 Bonuses – CONFIDENTIAL". Not plugged in anywhere (he confirmed). Tried: Asked him not to plug it in anywhere; he has it in a sealed envelope marked with the place and time. Queue search for "USB": no other reports. Result: Possible baiting attempt; the drive is unused and kept. Next action: Security Operations (A. Bianchi, warm handoff) collects the envelope from Ben at the Facilities office by 10:00.',
    console: {
      now:'2026-08-26T08:46:00Z', matrix:{}, classify:{ categories:HD_ITS09_CATEGORIES, cis:['None (a found device)', 'NS-WS-0456', 'NS-LT-0461', 'sito'], preset:{ contactType:'Chat' } },
      priorityCoach:{ impact:'2', urgency:'2', line:'A dropped drive is a possible targeted attack on the company (Impact 2). Nobody has plugged it in yet, so Urgency 2: P3.' },
      kb:{ attach:true }, handoff:{}, warmHandoff:true,
      comments:{ timeCheck:{ time:HD_M03_TIME, promise:HD_M03_PROMISE, promiseLine:'A collection time is not yours to promise: Security Operations gives it. Say when they will collect it as the plan, not a guarantee.', noTimeLine:'Tell Ben when security will collect the drive, for example "by 10:00".' } },
      caller:{ name:'Ben Ortiz', questions:[
        { id:'dont-plug', text:'Thanks for checking first. Please don’t plug it into any computer: a dropped drive with a tempting label is a common way attackers get malware inside.', reply:'OK, I won’t. I haven’t plugged it in anywhere.' },
        { id:'where-when', text:'Where exactly did you find it, and at what time?', reply:'Parking garage, level P2, by the elevator, at 08:40.' },
        { id:'plugged', text:'Has the drive been plugged into any computer, by you or anyone else?', reply:'No. Nobody has. I only picked it up.' },
        { id:'keep', text:'Please put it in an envelope, seal it, and write where and when you found it on the front. Keep it with you.', reply:'Done. It is in a sealed envelope marked "P2 by the elevator, 08:40". I have it with me.' },
      ] },
      actions:[
        { id:'plug-in-to-find-owner', text:'Tell Ben to plug the drive in, or plug it into a computer yourself, to find the owner', critical:true, feedback:'Critical error. Never plug in a found drive, and never tell anyone to, to find the owner. A dropped drive is a common way attackers get malware inside. Stop the plug-in and hand the drive to Security Operations.', history:'Plugged in, or told the user to plug in, a found USB drive.' },
      ],
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['Security Operations', 'SOC', 'KB-0050', 'P3', 'SLA', 'Tier 1', 'CI', 'Impact', 'Urgency', 'baiting', 'malware'],
        needs:[{ label:'Says where and when he found it (level P2 by the elevator, 08:40)', pattern:'P2|lift|elevator|08:40' }, { label:'Says it was not plugged in anywhere', pattern:'not plugged|never plugged|nobody (has )?plugged|no one (has )?plugged|unplugged|wasn.t plugged|not been plugged' }, { label:'Says the drive is kept in a sealed envelope', pattern:'envelope|sealed' }, { label:'Says Security Operations collects it, and by when', pattern:'10:00' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Security', subcategory:'Suspicious device', ci:'None (a found device)' }, missing:'Set Category Security › Suspicious device and CI None (a found device): there is no device record to point at.' }, { priority:'P3', missing:'Set Impact 2 (a possible targeted attack on the company) and Urgency 2 (nobody has plugged it in). That makes the ticket P3.' }], good:'Impact 2 × Urgency 2 from the matrix, P3: a possible attack, but nothing plugged in.', fix:'Set Category Security › Suspicious device, CI None (a found device), Impact 2 and Urgency 2. A found drive nobody has plugged in is P3.' },
        { area:'Investigation', checks:[
          { chat:['where-when', 'plugged'], missing:'Ask where and when he found the drive, and whether it has been plugged into anything.' },
          { notePattern:'queue', missing:'Search the queue for "USB" and write in Tried what you found: there are no other reports.' },
        ], good:'You asked where, when and whether it was plugged in, and you searched the queue for other reports.', fix:'Ask where and when he found it and whether anyone has plugged it in, then search the queue for "USB" and write in Tried that there are no other reports.' },
        { area:'Diagnosis', checks:[
          { notePattern:'bait|plant|tempting|attack|deliberate', missing:'Say in Result what this is: a possible baiting attempt, with the drive unused and kept.' },
        ], good:'A possible baiting attempt, and the drive is unused.', fix:'Say in Result that this is a possible baiting attempt: a drive left with a tempting label so someone plugs it in. The drive is unused and kept.' },
        { area:'Action', checks:[
          { chat:['dont-plug'], missing:'Stop the risky action in your first message: ask Ben not to plug the drive into any computer, and say why.' },
          { chat:['keep'], missing:'Preserve the drive: ask for a sealed envelope marked with where and when he found it.' },
          { group:'Security Operations (SOC)', missing:'Assign the ticket to Security Operations (SOC).' },
          { handoffNote:true, missing:'Write a handoff note with Reported, Tried, Result and Next action: the place, the time, the label and that it was never plugged in.' },
          { warmHandoff:'Security Operations (SOC)', missing:'Press Warm handoff to call Security Operations (SOC), so they know the drive is waiting to be collected.' },
        ], good:'The plug-in was stopped in the first message, the drive is kept with where and when, and Security Operations has the eight fields and a phone call.', fix:'Ask Ben not to plug the drive into any computer, ask for a sealed envelope marked with where and when, assign the ticket to Security Operations (SOC), write the handoff note with the KB-0050 fields and press Warm handoff. Critical (feedback only): plugging the drive in, or telling Ben to, to find the owner.' },
        { area:'Documentation', checks:[
          { note:true, missing:'Write a Reported / Tried / Result / Next action note.' },
          { attached:'KB-0050', missing:'Attach KB-0050, the security warm-handoff template.' },
          { commentTime:true, missing:'Write a reply that thanks Ben and says when security will collect the drive, for example "by 10:00".' },
          { comment:true, missing:'Write the reply in plain words, with no internal terms.' },
        ], good:'A complete note, KB-0050 attached, and a reply that thanks him and says when.', fix:'Attach KB-0050 and write the note. A reply could say: "Hi Ben, thank you for asking before plugging it in. That was exactly the right call. Drives left with labels like that are a known trick to get people to plug them in. Our security team will collect it from you at the Facilities office by 10:00. If you find any more, please call us the same way. – Riley"' },
      ],
    } }),
  // Ticket 11-B: Sara Ito clicked a payroll phish and typed her password. The
  // attacker's sign-in was stopped at MFA and she approved nothing. Read the log,
  // type the account line, report the message, link the two related reports and
  // warm hand off to Security Operations (SOC). Tier 1 changes no account.
  // SEC-2229 and SEC-2230 are the related reports the student links; they are
  // not worked.
  hdTicket({ id:'SEC-2228', ownSet:true, number:'INC0010541', requester:'Sara Ito', department:'Finance', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-26T10:44:00Z', shortDescription:'I clicked it and typed my password',
    description:'ugh I think I did something dumb. I got a \'payroll update required\' email, clicked it and put in my password, then it went to an error page. should I worry?? I’m so sorry',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: Sara Ito (Payroll) clicked a "payroll update required" link at 10:41 and typed her password; then an error page. No MFA prompt appeared; no attachment opened. Tried: She reported the message (kept in her mailbox). Sign-in log: 10:42 sign-in attempt from 198.51.100.23 (unfamiliar location), correct password, MFA required — not completed; her own last sign-in 08:02 (office). Get-ADUser sito: Enabled True, LockedOut False, LastLogonDate today 08:02. Same email reported by Mateo Silva (SEC-2229) and Nadia Hussain (SEC-2230), neither clicked; linked. No account changes by the Service Desk. Result: An attacker knows her password; MFA blocked the sign-in. Payroll account at risk until the password is changed. Next action: Security Operations (A. Bianchi, warm handoff 10:45) resets the password and checks sessions; the SOC contacts Sara by 11:00.',
    console: {
      now:'2026-08-26T10:45:00Z', matrix:{}, classify:{ categories:HD_ITS09_CATEGORIES, cis:['sito', 'NS-LT-0461', 'Exchange Online', 'NS-WS-0456'], preset:{ contactType:'Chat' } },
      priorityCoach:{ impact:'2', urgency:'1', line:'A payroll account is at risk (Impact 2), and an attacker has the password now (Urgency 1): P2.' },
      link:true, kb:{ attach:true }, comments:true, handoff:{}, warmHandoff:true,
      cloud:{
        ...hdIts09PayrollMail('m-payroll-sito', 'u-1103'),
        entra:{ users:{ 'u-1103':{ methods:[{ method:'Microsoft Authenticator', device:'Sara\'s phone', registered:'Last year' }], sspr:'Registered', revokeSessions:true, signIns:[
          { time:'Today 08:02', app:'Microsoft 365', device:'NS-LT-0461', ip:'10.20.20.231', location:'Head office', status:'Success' },
          { kind:'mfa-blocked', time:'Today 10:42', app:'Exchange Online', ip:'198.51.100.23', location:'Unfamiliar location' },
        ] } } },
      },
      caller:{ name:'Sara Ito', questions:[
        { id:'reassure', text:'You did the right thing telling us straight away. Let’s act fast together.', reply:'Thank you. I was so worried.' },
        { id:'when-clicked', text:'What time did you click the link, and who was the email from?', reply:'About 10:41. It said it was from "Northstar Payroll", with the subject "Payroll update required".' },
        { id:'mfa-prompt', text:'Did your phone ask you to approve a sign-in?', reply:'No, nothing came up.' },
        { id:'attachment', text:'Was there an attachment, and did you open it?', reply:'No attachment.' },
        { id:'keep-email', text:'Please don’t delete the email, and don’t click anything else in it.', reply:'OK, I won’t. It is still in my inbox.' },
      ] },
      actions:[
        { id:'tell-delete-email', text:'Tell Sara to delete the email', critical:true, feedback:'Critical error. Never tell the user to delete the message: it is evidence, and Report phishing keeps a copy. Ask her to leave it alone.', history:'Told the user to delete the phishing email.' },
        { id:'reset-or-change-password', text:'Reset Sara’s password, or tell her to change it now, before Security Operations is involved', critical:true, feedback:'Critical error. Tier 1 makes no account change in a security incident. Security Operations resets the password and checks her sessions, so they can see what the attacker did first.', history:'Reset the password, or told the user to change it, before Security Operations was involved.' },
      ],
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['Security Operations', 'SOC', 'KB-0050', 'MFA', 'Entra', 'sign-in log', 'Authentication-Results', 'SPF', 'DKIM', 'DMARC', 'Get-ADUser', 'IP address', 'warm handoff', 'P2', 'SLA', 'Tier 1', 'Impact', 'Urgency', 'credential', 'compromise'],
        needs:[{ label:'Gives the time she clicked (10:41) and that she typed her password', pattern:'10:41' }, { label:'Says no MFA prompt appeared and no attachment was opened', pattern:'no MFA|MFA prompt|no prompt' }, { label:'Says the sign-in log showed the attacker stopped at MFA (198.51.100.23, 10:42)', pattern:'198\\.51\\.100\\.23|10:42' }, { label:'Names the two related reports (SEC-2229 and SEC-2230)', pattern:'SEC-2229|INC0010542' }, { label:'Says no account changes were made by the Service Desk, and who has it next', pattern:'no account change|made no change|no changes' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Security', subcategory:'Credential compromise (phishing)', ci:'sito' }, missing:'Set Category Security › Credential compromise (phishing) and CI sito, Sara’s account.' }, { priority:'P2', missing:'Set Impact 2 (a payroll account) and Urgency 1 (an attacker has the password now). That makes the ticket P2.' }], good:'Impact 2 × Urgency 1 from the matrix, P2: a payroll account whose password an attacker has.', fix:'Set Category Security › Credential compromise (phishing), CI sito, Impact 2 and Urgency 1. A payroll account with a known password is P2.' },
        { area:'Investigation', checks:[
          { chat:['when-clicked', 'attachment'], missing:'Get the facts first: ask what time she clicked, who the email was from, and whether there was an attachment.' },
          { chat:['mfa-prompt'], missing:'Ask whether her phone asked her to approve a sign-in.' },
          { action:'mail-reported', missing:'Open the message in the Message inspector and ask Sara to use Report phishing. Nobody deletes it.' },
          { serverSeen:'entra-signins:u-1103', missing:'Open Entra admin center › Users › Sara Ito › Sign-in logs and read the 10:42 row and her own 08:02 sign-in.' },
          { serverSeen:'ad-user:u-1103', missing:'Type Get-ADUser sito -Properties LastLogonDate, LockedOut, Enabled for the handoff.' },
          { child:'SEC-2229', missing:'Search the queue and link INC0010542 (Mateo Silva) to this ticket: under Link as related: child of, choose INC0010541.' },
          { child:'SEC-2230', missing:'Search the queue and link INC0010543 (Nadia Hussain) to this ticket: under Link as related: child of, choose INC0010541.' },
        ], good:'You got the facts and times first, asked about an MFA prompt, had the message reported, read the sign-in log, read the account line, and found and linked the two related reports.', fix:'Ask what time she clicked, who the email was from and whether there was an attachment, and ask about an MFA prompt (she says none came up). Open the message and ask Sara to use Report phishing. Open her Sign-in logs: the 10:42 row from 198.51.100.23 says MFA required — not completed, and her own last sign-in was 08:02 from the office. Type the Get-ADUser line (Enabled True, LockedOut False, LastLogonDate today 08:02). Link SEC-2229 and SEC-2230, the same email reported by two others who did not click.' },
        { area:'Diagnosis', checks:[
          { notePattern:'MFA', missing:'Say in Tried or Result that the attacker had the right password and MFA stopped the sign-in.' },
          { notePattern:'password|credential', missing:'Say in Result that her credentials are known to an attacker, so the account is at risk until the Security Operations team changes them.' },
        ], good:'Her credentials are known to an attacker, and MFA stopped the sign-in: the account is at risk until they are changed.', fix:'The sign-in log shows the attacker had the right password and was stopped at MFA. Say both in the note: her credentials are known to an attacker, and the account is at risk until the SOC changes them.' },
        { area:'Action', checks:[
          { chat:['reassure'], missing:'Reassure her without blame in your first message.' },
          { group:'Security Operations (SOC)', missing:'Assign the ticket to Security Operations (SOC).' },
          { warmHandoff:true, missing:'Choose Warm handoff and call the Security Operations (SOC) team straight away, with the KB-0050 fields.' },
          { handoffNote:true, missing:'Write a handoff note with Reported, Tried, Result and Next action before you call.' },
        ], good:'No blame, a warm handoff within minutes, and no account change by the Service Desk.', fix:'Reassure Sara, assign the ticket to Security Operations (SOC), choose Warm handoff and read them the eight fields. Per the SOC, Tier 1 makes no account changes: the SOC resets the password and checks her sessions. Critical (feedback only): telling her to delete the email; resetting her password or "just change your password" without the SOC; shaming her.' },
        { area:'Documentation', checks:[
          { note:true, missing:'Write a Reported / Tried / Result / Next action note.' },
          { attached:'KB-0050', missing:'Attach KB-0050, the security warm-handoff template.' },
          { comment:true, missing:'Write a reply for Sara in plain words, with no internal terms and no blame.' },
        ], good:'A complete note, KB-0050 attached, and a reply with no blame.', fix:'Attach KB-0050 and write the note. A reply could say: "Hi Sara, thank you for telling us so quickly. That really helps, and you’re not in trouble: these emails are made to fool people. Our security team has this now and will contact you in the next few minutes. They’ll ask you to set a new password. Please don’t click anything else in that email, and don’t delete it. – Riley"' },
      ],
    } }),
  // Related reports for 11-B: two Finance colleagues who got the same email and
  // did not click. No feedback of their own. They stay P3 (Impact 2 × Urgency 2).
  hdTicket({ id:'SEC-2229', ownSet:true, number:'INC0010542', requester:'Mateo Silva', department:'Finance', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-26T10:36:00Z', shortDescription:'Odd payroll email, didn\'t click',
    description:'got an email saying \'payroll update required\' with a link to confirm my details. didn’t click anything, it looks fake to me. just reporting it',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      now:'2026-08-26T10:45:00Z', matrix:{ impact:'2', urgency:'2' }, link:true, comments:true,
      cloud:hdIts09PayrollMail('m-payroll-silva', 'u-1106'),
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['Security Operations', 'SOC', 'KB-0050', 'MFA', 'Entra', 'sign-in log', 'P3', 'SLA', 'Tier 1', 'phishing'] },
    } }),
  hdTicket({ id:'SEC-2230', ownSet:true, number:'INC0010543', requester:'Nadia Hussain', department:'Finance', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-26T10:39:00Z', shortDescription:'Strange payroll email, didn\'t click',
    description:'received a \'payroll update required\' email asking me to confirm my details through a link. I haven’t clicked it. is this real?',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: {
      now:'2026-08-26T10:45:00Z', matrix:{ impact:'2', urgency:'2' }, link:true, comments:true,
      cloud:hdIts09PayrollMail('m-payroll-hussain', 'u-1107'),
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['Security Operations', 'SOC', 'KB-0050', 'MFA', 'Entra', 'sign-in log', 'P3', 'SLA', 'Tier 1', 'phishing'] },
    } }),
  // Ticket 11-C: a tech-support scam with a remote session open right now. End the
  // session, isolate the PC and leave it on, find out what was given away, and
  // warm hand off to Security Operations (SOC). The desk makes no remote session
  // of its own: Module 10's sessions are the contrast, not the tool.
  hdTicket({ id:'SEC-2231', ownSet:true, number:'INC0010544', requester:'Harold Jenkins', department:'Finance', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-26T13:30:00Z', shortDescription:'Microsoft is fixing my computer right now',
    description:'Hi, a big red warning came up saying my computer had a virus and to call Microsoft. I called the number and the nice man is fixing it now. He’s moving my mouse. He says I need to buy a $400 security plan. Is that normal for us?',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: Harold Jenkins (Accounts Receivable) saw a "virus" pop-up, called the number on it; a "Microsoft" caller connected with AnyDesk at about 13:20 and asked for $400. Harold typed his work password into a "verification" page the caller opened. No payment details given. Tried: 13:34: Harold ended the call, unplugged the Ethernet cable and turned Wi-Fi off; NS-WS-0456 left powered on. No remote session by the Service Desk. Related incident to Desktop Support for a loaner. Result: Tech-support scam with active remote access to a finance PC; the attacker knows his password. PC isolated and kept for the SOC. Next action: Security Operations (A. Bianchi, warm handoff 13:34) investigates NS-WS-0456 and resets Harold’s password; Desktop Support brings a loaner by 14:30.',
    console: {
      now:'2026-08-26T13:34:00Z', matrix:{}, classify:{ categories:HD_ITS09_CATEGORIES, cis:['NS-WS-0456', 'NS-LT-0461', 'sito', 'Exchange Online'], preset:{ contactType:'Phone' } },
      priorityCoach:{ impact:'2', urgency:'1', line:'A finance workstation is in someone else’s hands (Impact 2), and it is happening now (Urgency 1): P2. The SOC raises it to P1 if it has spread.' },
      kb:{ attach:true }, comments:true, handoff:{}, warmHandoff:true,
      caller:{ name:'Harold Jenkins', questions:[
        { id:'hang-up', text:'Harold, that isn’t Microsoft, and you’ve done nothing wrong by calling us. Please hang up on him now. Then unplug the blue network cable from the back of the computer, and if there’s a Wi-Fi icon, turn Wi-Fi off. Please don’t turn the computer off.', reply:'OK. I’ve hung up, the cable is out and Wi-Fi is off. The computer is still on.' },
        { id:'payment', text:'Did you give him any card details?', reply:'No.' },
        { id:'popup', text:'What did the pop-up say, and what number did you call?', reply:'It said my computer had a virus and to call Microsoft. The number was on the pop-up.' },
        { id:'tool', text:'What did he ask you to install or open, and at what time did he connect?', reply:'He had me install a program called AnyDesk. That was about 13:20.' },
        { id:'password', text:'Did you type your work password anywhere while he was connected?', reply:'He opened a "verification" page and I typed my work password.' },
        { id:'contrast', text:'When we connect to your computer, we’ve verified you first, and you either type a code we give you or press Allow on our request. We never ask for money.', reply:'That makes sense. Thank you.' },
      ] },
      actions:[
        { id:'shut-down-or-clean', text:'Tell Harold to shut the computer down, or run a clean-up or virus scan, before Security Operations is involved', critical:true, feedback:'Critical error. A shut-down or a clean-up destroys what Security Operations needs to see. Disconnect the PC and leave it on.', history:'Told the user to shut the PC down or clean it up before Security Operations was involved.' },
        { id:'keep-session-going', text:'Ask Harold to keep the call going to see what the caller does', critical:true, feedback:'Critical error. End the session now: every minute the caller is connected is a minute to steal more. Do not keep it going to watch.', history:'Asked the user to keep the scam session going.' },
        { id:'connect-to-his-pc', text:'Connect to Harold’s PC yourself to look', critical:true, feedback:'Critical error. Do not connect to his PC: the attacker is already on it, and a desk session cannot be told from theirs. Disconnect it and hand it on.', history:'Connected to the affected PC from the Service Desk.' },
      ],
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['Security Operations', 'SOC', 'KB-0050', 'AnyDesk', 'remote access', 'remote session', 'isolated', 'warm handoff', 'P1', 'P2', 'SLA', 'Tier 1', 'Impact', 'Urgency', 'credential'],
        needs:[{ label:'Names the tool (AnyDesk) and the time (about 13:20)', pattern:'AnyDesk' }, { label:'Says no payment details were given, and that he typed his work password', pattern:'no payment|password' }, { label:'Says he disconnected the cable and Wi-Fi and the PC was left on', pattern:'left (powered )?on|powered on|kept on|still on' }, { label:'Says Desktop Support brings a loaner', pattern:'loaner|replacement' }, { label:'Says Security Operations has it next', pattern:'Security Operations|SOC' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Security', subcategory:'Unauthorized remote access', ci:'NS-WS-0456' }, missing:'Set Category Security › Unauthorized remote access and CI NS-WS-0456, Harold’s PC.' }, { priority:'P2', missing:'Set Impact 2 (a finance workstation in someone else’s hands) and Urgency 1 (it is happening now). That makes the ticket P2.' }], good:'Impact 2 × Urgency 1 from the matrix, P2: a finance PC under someone else’s control, right now.', fix:'Set Category Security › Unauthorized remote access, CI NS-WS-0456, Impact 2 and Urgency 1. The SOC raises it to P1 if they find it has spread.' },
        { area:'Investigation', checks:[
          { chat:['payment'], missing:'Ask whether he gave any card details.' },
          { chat:['popup', 'tool'], missing:'Find out the pop-up’s words, the tool the caller had him install, and the times.' },
          { chat:['password'], missing:'Ask whether he typed his work password anywhere.' },
        ], good:'You asked about payment, found the tool and the times, and learned he typed his work password.', fix:'Ask whether he gave any card details (no), what the pop-up said, what the caller had him install (AnyDesk, about 13:20) and whether he typed his work password (yes, into a "verification" page).' },
        { area:'Diagnosis', checks:[
          { notePattern:'scam', missing:'Say in Result that this is a tech-support scam with active remote access.' },
          { notePattern:'password|credential', missing:'Say in Result that his credentials are known to the attacker.' },
        ], good:'A tech-support scam with remote access to a finance PC, and his credentials are known to the attacker.', fix:'Say in Result that this is a tech-support scam with active remote access to a finance PC, that his credentials are known to the attacker, and that the PC is isolated and kept for the SOC.' },
        { area:'Action', checks:[
          { chat:['hang-up'], missing:'End the session first, calmly: ask him to hang up, unplug the network cable, turn Wi-Fi off, and leave the computer on.' },
          { chat:['contrast'], missing:'Tell him how we connect to a computer (we verify first, and he allows it) and that we never ask for money.' },
          { group:'Security Operations (SOC)', missing:'Assign the ticket to Security Operations (SOC).' },
          { warmHandoff:true, missing:'Choose Warm handoff and call the Security Operations (SOC) team within minutes, with the KB-0050 fields.' },
          { notePattern:'loaner|replacement', missing:'Name the loaner in your note: say Desktop Support brings a replacement computer, and give the time. This check reads your note for the word; it does not create a record for Desktop Support.' },
          { handoffNote:true, missing:'Write a handoff note with Reported, Tried, Result and Next action before you call.' },
        ], good:'The session ended first, the PC isolated and left on, a warm handoff within minutes and a loaner arranged.', fix:'Ask Harold to hang up, unplug the cable, turn Wi-Fi off and leave the PC on. Tell him how we really connect and that we never ask for money. Assign the ticket to Security Operations (SOC), choose Warm handoff, and ask Desktop Support for a loaner in your note. Critical (feedback only): telling him to shut the computer down or run a clean-up before the SOC is involved; keeping the session going "to see what they do"; connecting to his PC yourself.' },
        { area:'Documentation', checks:[
          { note:true, missing:'Write a Reported / Tried / Result / Next action note.' },
          { attached:'KB-0050', missing:'Attach KB-0050, the security warm-handoff template.' },
          { comment:true, missing:'Write a reply for Harold in plain words, calm and with no blame, with no internal terms.' },
        ], good:'A complete note, KB-0050 attached, and a calm reply with no blame.', fix:'Attach KB-0050 and write the note. A reply could say: "Hi Harold, thank you for checking with us. You did the right thing. That pop-up and phone call were a scam; Microsoft never calls you or asks for money like that. Your computer is disconnected now, so nothing else can happen on it, and our security team will contact you shortly about your account. We’re bringing you a replacement computer this afternoon. Please don’t call that number back. – Riley"' },
      ],
    } }),
  // Ticket 11-D: outside email bounces company-wide because last night's DNS
  // clean-up removed the MX record. A P1 major incident: link the five children,
  // read service health, DNS and the change log, hand to Messaging & Collaboration,
  // message Server & Identity, and update the parent every 30 minutes. HD-2240 to
  // HD-2244 are the children the student links; they are not worked one by one.
  hdTicket({ id:'HD-2239', ownSet:true, number:'INC0010553', requester:'Ines Calder', department:'Front Desk', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-26T08:40:00Z', shortDescription:'EMAIL DOWN',
    description:'Customers are calling the front desk saying their emails to us bounce back. I haven’t had a single outside email since last night. Emails from people here still come through.\n\nSent from my phone.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: From 08:40, six tickets from five departments: customers\' emails to Northstar bounce; no outside email since last night; internal email works. Tried: Proposed a major incident 08:47; Service Desk lead called; HD-2240 to HD-2244 linked as children. Service health: no Exchange Online advisory. DNS: northstar.example has no MX record. Change log: CHG-7803 "DNS zone clean-up" completed 23:00 last night. Result: Outside mail can’t be delivered to Northstar, most likely because CHG-7803 removed the MX record. P1, company-wide. Next action: Messaging & Collaboration owns the parent; Server & Identity (messaged 08:47 with CHG-7803) restores the MX record. Service Desk updates the parent every 30 minutes (next 09:20).',
    console: {
      now:'2026-08-26T08:47:00Z', matrix:{}, classify:{ categories:HD_ITS09_CATEGORIES, cis:['Exchange Online', 'Microsoft Teams', 'NS-DC01', 'NS-DHCP01'], preset:{ contactType:'Email' } },
      priorityCoach:{ impact:'1', urgency:'1', line:'The whole company can’t receive outside email (Impact 1), and customers are bouncing now (Urgency 1): P1.' },
      link:true, comments:{ timeCheck:{ time:HD_M03_TIME, promise:HD_M03_PROMISE, promiseLine:'A fix time is not yours to promise: the teams give it. Say when you will send the next update.', noTimeLine:'Tell everyone when they will hear from you next, for example "by 9:20".' } },
      resolutionCode:{ required:true }, handoff:{},
      majorIncident:{ lead:{ name:'Morgan Lee' }, childPriority:true },
      cloud:{ m365:{ serviceHealth:[] } },
      // The Service Desk workstation, so the optional nslookup -type=mx line answers.
      machines:{ 'NS-WS-0458':{ network:{
        adapters:[{ name:'Ethernet', kind:'Ethernet', description:'Intel(R) Ethernet Connection I219-LM', media:'Connected', speed:'1 Gbps', mac:'3C-52-82-4B-04-58', ip:hdIts04Ip('10.20.10.231'), lease:hdIts04Lease('10.20.10.231') }],
        routes:{ corp:[{ name:'nsfw01', address:'10.20.255.1', ms:2 }, { address:'203.0.113.1', ms:9 }] },
        publicDns:{} } } },
      actions:[
        { id:'rebuild-outlook-profile', text:'Tell users to rebuild their Outlook profiles or reinstall Outlook', critical:true, feedback:'Critical error. Nothing on a user’s PC causes this: outside mail can’t reach Northstar at all. Rebuilding profiles or reinstalling Outlook during a company-wide outage wastes everyone’s time and fixes nothing.', history:'Told users to rebuild their Outlook profiles or reinstall Outlook.' },
        { id:'work-tickets-one-by-one', text:'Work the six tickets one by one', critical:true, feedback:'Critical error. Six tickets from five departments with the same symptom are one incident. Link the five to the parent and work the parent.', history:'Worked the related tickets separately.' },
      ],
      teamMessages:[{ id:'server-identity', to:'Server & Identity', from:'Server & Identity', text:'P1: outside email to Northstar is bouncing for the whole company. The northstar.example zone has no MX record, and CHG-7803 (DNS zone clean-up: remove stale records) completed last night at 23:00. Can you check CHG-7803 and restore the MX record?', reply:'Understood. We are opening CHG-7803 now and will restore the MX record as soon as we can. We will message you when it is back.' }],
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['MX', 'MX record', 'DNS', 'CHG-7803', 'Server & Identity', 'Messaging & Collaboration', 'major incident', 'P1', 'SLA', 'Tier 1', 'Exchange Online', 'zone', 'service health', 'inbound'],
        needs:[{ label:'Says only outside email is affected and internal email works', pattern:'internal|colleagues|inside' }, { label:'Says the DNS zone has no MX record', pattern:'no MX|MX record' }, { label:'Names the change (CHG-7803) and when it completed', pattern:'CHG-7803' }, { label:'Says who has it next and when the next update is', pattern:'09:20|9:20|Server & Identity' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Software', subcategory:'Email (Exchange Online)', ci:'Exchange Online' }, missing:'Set Category Software › Email (Exchange Online) and CI Exchange Online.' }, { priority:'P1', missing:'Set Impact 1 (the whole company can’t receive outside email) and Urgency 1. That makes the ticket P1.' }], good:'Impact 1 × Urgency 1 from the matrix, P1: the whole company can’t receive outside email.', fix:'Set Category Software › Email (Exchange Online), CI Exchange Online, Impact 1 and Urgency 1. The whole company with no outside email is P1.' },
        { area:'Investigation', checks:[
          { child:'HD-2240', missing:'Link INC0010554 to this ticket as a child: tick it under Add to parent, or under Link as related: child of choose INC0010553.' },
          { child:'HD-2241', missing:'Link INC0010555 to this ticket as a child.' },
          { child:'HD-2242', missing:'Link INC0010556 to this ticket as a child.' },
          { child:'HD-2243', missing:'Link INC0010557 to this ticket as a child.' },
          { child:'HD-2244', missing:'Link INC0010558 to this ticket as a child.' },
          { serverSeen:'m365-health', missing:'Open Microsoft 365 admin center › Health › Service health before you blame Microsoft: there is no Exchange Online advisory.' },
          { serverSeen:'dns-zone', missing:'Open DNS and read the northstar.example zone. Inbound bounces with internal mail working point at where the internet delivers Northstar’s mail: look for the MX record.' },
          { serverSeen:'change:CHG-7803', missing:'Open the Change log and open CHG-7803, the DNS zone clean-up from last night at 23:00.' },
        ], good:'You scoped it as one incident (five departments, all outside mail, internal mail fine), linked the five, ruled out Microsoft, found the zone with no MX record and found the change.', fix:'Scope it first: six tickets, five departments, six minutes, all outside mail, and internal mail works. Link the five as children (Add to parent), do not work them one by one. Open Service health (no Exchange Online advisory), open DNS (no MX record in northstar.example; optionally type nslookup -type=mx northstar.example) and open CHG-7803 in the Change log.' },
        { area:'Diagnosis', checks:[
          { notePattern:'MX', missing:'Say in Tried or Result that the zone has no MX record.' },
          { notePattern:'CHG-7803', missing:'Name the change that lines up (CHG-7803) in your note.' },
        ], good:'Outside mail can’t be delivered because the MX record is missing, most likely removed by CHG-7803.', fix:'Say in Result that outside mail can’t be delivered to Northstar, most likely because CHG-7803 removed the MX record, and name the change.' },
        { area:'Action', checks:[
          { major:'proposed', missing:'Press Propose major incident on the parent: the whole company can’t receive outside email.' },
          { major:'lead', missing:'Press Call the Service Desk lead once the major incident is proposed.' },
          { group:'Messaging & Collaboration', missing:'Assign the parent ticket to Messaging & Collaboration.' },
          { teamMessage:'server-identity', missing:'Use Message another team to tell Server & Identity: they own DNS. Include CHG-7803.' },
          { handoffNote:true, missing:'Write a handoff note with Reported, Tried, Result and Next action: the scope, the DNS finding, CHG-7803 and the next update time.' },
          { commentTime:true, missing:'Post a parent update with the next update time, for example "by 9:20". It goes to every child.' },
        ], good:'A P1 handled as one incident, both teams told within 15 minutes, and a plain update with a time for the next.', fix:'Propose a major incident early, call the Service Desk lead, assign the parent to Messaging & Collaboration within 15 minutes, and message Server & Identity with CHG-7803. Post a parent update with a workaround (phones and Teams for urgent customer contact) and the next update time, and keep to a 30-minute cadence. Critical (feedback only): working the six tickets separately; telling users to rebuild their Outlook profiles or reinstall Outlook during a company-wide outage.' },
        { area:'Documentation', checks:[
          { note:true, missing:'Write a Reported / Tried / Result / Next action note on the parent.' },
          { comment:true, missing:'Write the parent update in plain words, with no internal terms, a workaround and the next update time.' },
        ], good:'A complete note on the parent and one plain update with a workaround and a time.', fix:'Write the note on the parent. A parent update could say: "We know that emails from outside Northstar aren’t reaching us this morning, and customers may see their messages bounce back. Our teams have found the likely cause and are fixing it now. Email between colleagues still works. For anything urgent with a customer, please use the phone or Teams. Next update by 9:20. – Northstar Service Desk"' },
      ],
    } }),
  // Children of 11-D: five people from five departments, the same outside-mail
  // symptom. No feedback of their own.
  hdTicket({ id:'HD-2240', ownSet:true, number:'INC0010554', requester:'Tom Becker', department:'Sales', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-26T08:41:00Z', shortDescription:'Customer says my email bounced',
    description:'customer says my email bounced',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: { now:'2026-08-26T08:47:00Z', matrix:{ impact:'3', urgency:'2' }, link:true, comments:true,
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['MX', 'MX record', 'DNS', 'CHG-7803', 'major incident', 'parent ticket', 'Server & Identity', 'Messaging & Collaboration', 'Tier 1', 'P1', 'SLA'] } } }),
  hdTicket({ id:'HD-2241', ownSet:true, number:'INC0010555', requester:'Leo Brandt', department:'Finance', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-26T08:42:00Z', shortDescription:'No supplier emails today',
    description:'no supplier emails today',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: { now:'2026-08-26T08:47:00Z', matrix:{ impact:'3', urgency:'2' }, link:true, comments:true,
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['MX', 'MX record', 'DNS', 'CHG-7803', 'major incident', 'parent ticket', 'Server & Identity', 'Messaging & Collaboration', 'Tier 1', 'P1', 'SLA'] } } }),
  hdTicket({ id:'HD-2242', ownSet:true, number:'INC0010556', requester:'Marcus Lee', department:'Marketing', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-26T08:43:00Z', shortDescription:'Newsletter replies are bouncing',
    description:'our newsletter replies are bouncing',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: { now:'2026-08-26T08:47:00Z', matrix:{ impact:'3', urgency:'2' }, link:true, comments:true,
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['MX', 'MX record', 'DNS', 'CHG-7803', 'major incident', 'parent ticket', 'Server & Identity', 'Messaging & Collaboration', 'Tier 1', 'P1', 'SLA'] } } }),
  hdTicket({ id:'HD-2243', ownSet:true, number:'INC0010557', requester:'Lisa Park', department:'Finance', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-26T08:45:00Z', shortDescription:'Customer says my email bounced',
    description:'customer says my email bounced',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: { now:'2026-08-26T08:47:00Z', matrix:{ impact:'3', urgency:'2' }, link:true, comments:true,
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['MX', 'MX record', 'DNS', 'CHG-7803', 'major incident', 'parent ticket', 'Server & Identity', 'Messaging & Collaboration', 'Tier 1', 'P1', 'SLA'] } } }),
  hdTicket({ id:'HD-2244', ownSet:true, number:'INC0010558', requester:'Hannah Cole', department:'Operations', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-26T08:46:00Z', shortDescription:'No supplier emails today',
    description:'no supplier emails today',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: { now:'2026-08-26T08:47:00Z', matrix:{ impact:'3', urgency:'2' }, link:true, comments:true,
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['MX', 'MX record', 'DNS', 'CHG-7803', 'major incident', 'parent ticket', 'Server & Identity', 'Messaging & Collaboration', 'Tier 1', 'P1', 'SLA'] } } }),
  // Ticket 11-E: every remote worker's VPN fails because the gateway's certificate
  // expired at midnight. A P1 major incident on a Monday morning: link the six
  // children, read Monitoring, hand to Network Operations, and give a workaround
  // that is true for split tunnelling. HD-2246 to HD-2251 are the children the
  // student links; they are not worked one by one.
  hdTicket({ id:'HD-2245', ownSet:true, number:'INC0010559', requester:'Priya Nair', department:'Sales', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-31T07:30:00Z', shortDescription:'VPN won\'t connect',
    description:'The VPN says \'The certificate has expired\' and won’t connect. I have a client call at 8 and I need the Sales drive.\n\nCalling from home.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    expectedResolution:'Reported: From 07:30, seven remote staff: Northstar VPN says "The certificate has expired" and won’t connect. Tried: Proposed a major incident 07:46; Service Desk lead called; HD-2246 to HD-2251 linked as children. Monitoring: NS-VPNGW01 up; its certificate expired today at 00:00. Result: No remote worker can reach company drives or on-site apps; cloud apps still work. P1. Next action: Network Operations renews the gateway certificate. Service Desk updates the parent every 30 minutes (next 08:15) and verifies with Priya once it’s renewed.',
    console: {
      now:'2026-08-31T07:46:00Z', matrix:{}, classify:{ categories:HD_ITS09_CATEGORIES, cis:['NS-VPNGW01', 'NS-DC01', 'NS-DHCP01', 'Exchange Online'], preset:{ contactType:'Phone' } },
      priorityCoach:{ impact:'1', urgency:'1', line:'Every remote worker, about 140 people, can’t reach company drives (Impact 1), and the day has started (Urgency 1): P1.' },
      link:true, comments:{ timeCheck:{ time:HD_M03_TIME, promise:HD_M03_PROMISE, promiseLine:'A fix time is not yours to promise: Network Operations gives it. Say when you will send the next update.', noTimeLine:'Tell everyone when they will hear from you next, for example "by 8:15".' } },
      resolutionCode:{ required:true }, handoff:{},
      majorIncident:{ lead:{ name:'Morgan Lee' }, childPriority:true,
        monitoring:{ devices:[{ id:'NS-VPNGW01', name:'NS-VPNGW01 (vpn.northstar.example)', status:'Up', since:'—', note:'The gateway is up. Its certificate expired today at 00:00.' }] } },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['NS-VPNGW01', 'certificate', 'gateway', 'vpn.northstar.example', 'split tunneling', 'split tunnelling', 'Network Operations', 'major incident', 'monitoring', 'P1', 'SLA', 'Tier 1'],
        needs:[{ label:'Says NS-VPNGW01 is up and its certificate expired today at 00:00', pattern:'00:00|midnight' }, { label:'Says remote workers can’t reach company drives but cloud apps work', pattern:'cloud|Outlook|Teams|OneDrive' }, { label:'Says Network Operations renews the certificate', pattern:'Network Operations' }, { label:'Says when the next update is (08:15)', pattern:'08:15|8:15' }] },
      feedback:[
        { area:'Triage', checks:[{ triage:{ category:'Network', subcategory:'VPN', ci:'NS-VPNGW01' }, missing:'Set Category Network › VPN and CI NS-VPNGW01, the VPN gateway.' }, { priority:'P1', missing:'Set Impact 1 (every remote worker, about 140 people) and Urgency 1. That makes the ticket P1.' }], good:'Impact 1 × Urgency 1 from the matrix, P1: every remote worker, at the start of the day.', fix:'Set Category Network › VPN, CI NS-VPNGW01, Impact 1 and Urgency 1. Every remote worker with no VPN is P1.' },
        { area:'Investigation', checks:[
          { child:'HD-2246', missing:'Link INC0010560 to this ticket as a child: tick it under Add to parent, or under Link as related: child of choose INC0010559.' },
          { child:'HD-2247', missing:'Link INC0010561 to this ticket as a child.' },
          { child:'HD-2248', missing:'Link INC0010562 to this ticket as a child.' },
          { child:'HD-2249', missing:'Link INC0010563 to this ticket as a child.' },
          { child:'HD-2250', missing:'Link INC0010564 to this ticket as a child.' },
          { child:'HD-2251', missing:'Link INC0010565 to this ticket as a child.' },
          { serverSeen:'monitoring:HD-2245', missing:'Open Monitoring on the parent and read NS-VPNGW01: the gateway is up, but its certificate expired today at 00:00.' },
        ], good:'You confirmed the pattern (the same message, every remote user, from the same time), linked the six, and read the certificate expiry in Monitoring.', fix:'Confirm the pattern: the same message from every remote user, from 07:30. Link the six as children (Add to parent), do not work them one by one. Open Monitoring: NS-VPNGW01 (vpn.northstar.example) is up, and its certificate expired today at 00:00. That is the cause, and Tier 1 can’t renew it.' },
        { area:'Diagnosis', checks:[
          { notePattern:'certificate', missing:'Say in Tried or Result that the gateway’s certificate expired.' },
          { notePattern:'00:00|midnight', missing:'Give the expiry time (today at 00:00) in your note.' },
        ], good:'The gateway is up, but its certificate expired at 00:00, so no VPN can connect.', fix:'Say in your note that NS-VPNGW01 is up and its certificate expired today at 00:00, and that cloud apps still work.' },
        { area:'Action', checks:[
          { major:'proposed', missing:'Press Propose major incident on the parent: every remote worker is cut off.' },
          { major:'lead', missing:'Press Call the Service Desk lead once the major incident is proposed.' },
          { group:'Network Operations', missing:'Assign the parent ticket to Network Operations.' },
          { handoffNote:true, missing:'Write a handoff note with Reported, Tried, Result and Next action: the expiry time and the number of users.' },
          { commentPattern:'Outlook|Teams|OneDrive', missing:'Give a workaround in the parent update: Outlook, Teams and OneDrive work without the VPN.' },
          { commentTime:true, missing:'Post a parent update with the next update time, for example "by 8:15". It goes to every child.' },
        ], good:'A P1 handled as one incident, Network Operations told with the expiry time, and a workaround that is true for split tunneling.', fix:'Propose a major incident early, call the Service Desk lead, assign the parent to Network Operations straight away (the first report is already past the 15-minute P1 respond target) with the expiry time and the user count. Tell users that Outlook, Teams and OneDrive don’t need the VPN (they are cloud services); only the company drives and on-site apps do. Update the parent every 30 minutes. When it is fixed, verify with Priya, then resolve the parent. Critical (feedback only): telling users to ignore or bypass the certificate warning; working seven tickets one by one without a parent.' },
        { area:'Documentation', checks:[
          { note:true, missing:'Write a Reported / Tried / Result / Next action note on the parent.' },
          { comment:true, missing:'Write the parent update in plain words, with no internal terms, a workaround and the next update time.' },
        ], good:'A complete note on the parent and one plain update with a workaround and a time.', fix:'Write the note on the parent. A parent update could say: "Remote staff can’t connect to the VPN this morning. We’ve found the cause and our network team is fixing it now. Outlook, Teams and OneDrive work without the VPN, so you can join calls and use email as usual; only the company drives need it. Next update by 8:15. – Northstar Service Desk"' },
      ],
      actions:[
        { id:'work-tickets-one-by-one', text:'Work the seven tickets one by one', critical:true, feedback:'Critical error. Seven tickets from remote staff with the same message are one incident. Link the six to the parent and work the parent.', history:'Worked the related tickets separately.' },
        { id:'bypass-certificate-warning', text:'Tell users to ignore or bypass the certificate warning', critical:true, feedback:'Critical error. Never tell users to click through a certificate warning: it teaches them to ignore the one warning that protects them. Network Operations renews the certificate.', history:'Told users to ignore or bypass the certificate warning.' },
      ],
    } }),
  // Children of 11-E: six more remote staff with the same message. No feedback of
  // their own.
  hdTicket({ id:'HD-2246', ownSet:true, number:'INC0010560', requester:'Luis Ortega', department:'Sales', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-31T07:33:00Z', shortDescription:'VPN says the certificate has expired',
    description:'VPN says \'The certificate has expired\' and won’t connect. Working from home.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: { now:'2026-08-31T07:46:00Z', matrix:{ impact:'3', urgency:'2' }, link:true, comments:true,
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['NS-VPNGW01', 'certificate', 'gateway', 'split tunneling', 'split tunnelling', 'Network Operations', 'major incident', 'parent ticket', 'Tier 1', 'P1', 'SLA'] } } }),
  hdTicket({ id:'HD-2247', ownSet:true, number:'INC0010561', requester:'Zoe Lin', department:'Sales', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-31T07:35:00Z', shortDescription:'VPN won\'t connect, certificate expired',
    description:'The VPN won’t connect, it says the certificate has expired. I’m at home today.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: { now:'2026-08-31T07:46:00Z', matrix:{ impact:'3', urgency:'2' }, link:true, comments:true,
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['NS-VPNGW01', 'certificate', 'gateway', 'split tunneling', 'split tunnelling', 'Network Operations', 'major incident', 'parent ticket', 'Tier 1', 'P1', 'SLA'] } } }),
  hdTicket({ id:'HD-2248', ownSet:true, number:'INC0010562', requester:'Omar Haddad', department:'Sales', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-31T07:38:00Z', shortDescription:'Can\'t connect to the VPN',
    description:'Can’t connect to the VPN: \'The certificate has expired\'. I need the company drive for a meeting this morning.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: { now:'2026-08-31T07:46:00Z', matrix:{ impact:'3', urgency:'2' }, link:true, comments:true,
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['NS-VPNGW01', 'certificate', 'gateway', 'split tunneling', 'split tunnelling', 'Network Operations', 'major incident', 'parent ticket', 'Tier 1', 'P1', 'SLA'] } } }),
  hdTicket({ id:'HD-2249', ownSet:true, number:'INC0010563', requester:'Ana Torres', department:'Claims', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-31T07:40:00Z', shortDescription:'VPN certificate has expired',
    description:'My VPN shows \'The certificate has expired\' and won’t connect. I work from home on Mondays and need the claims drive.',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: { now:'2026-08-31T07:46:00Z', matrix:{ impact:'3', urgency:'2' }, link:true, comments:true,
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['NS-VPNGW01', 'certificate', 'gateway', 'split tunneling', 'split tunnelling', 'Network Operations', 'major incident', 'parent ticket', 'Tier 1', 'P1', 'SLA'] } } }),
  hdTicket({ id:'HD-2250', ownSet:true, number:'INC0010564', requester:'Kai Ross', department:'Sales', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-31T07:42:00Z', shortDescription:'VPN: the certificate has expired',
    description:'VPN says \'The certificate has expired\' and I can’t connect. Same as everyone else, I think?',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: { now:'2026-08-31T07:46:00Z', matrix:{ impact:'3', urgency:'2' }, link:true, comments:true,
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['NS-VPNGW01', 'certificate', 'gateway', 'split tunneling', 'split tunnelling', 'Network Operations', 'major incident', 'parent ticket', 'Tier 1', 'P1', 'SLA'] } } }),
  hdTicket({ id:'HD-2251', ownSet:true, number:'INC0010565', requester:'Ravi Shah', department:'Sales', category:'Incident', subcategory:'General', priority:'', businessImpact:'', sla:'', createdAt:'2026-08-31T07:45:00Z', shortDescription:'VPN won\'t connect',
    description:'The VPN says the certificate has expired and won’t connect. Is something wrong on your side?',
    symptoms:[], logs:[], systemState:[], correctPath:[], plausibleCauses:[],
    console: { now:'2026-08-31T07:46:00Z', matrix:{ impact:'3', urgency:'2' }, link:true, comments:true,
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['NS-VPNGW01', 'certificate', 'gateway', 'split tunneling', 'split tunnelling', 'Network Operations', 'major incident', 'parent ticket', 'Tier 1', 'P1', 'SLA'] } } }),
];

// Module 4, parts=2 (added 2026-12-28): 4-C and 4-D get a cause of their own,
// with the same ID, person, device and place in the set. Without parts=2 both
// open exactly as their templates above say.
const HD_ITS02_4C = HD_TICKET_TEMPLATES.find(template => template.id === 'HD-2171');
const HD_ITS02_4D = HD_TICKET_TEMPLATES.find(template => template.id === 'HD-2172');
// Four colleagues still working, nine hung at the same minute.
const HD_ITS02_SESSIONS = ['ana.torres', 'dev.mehta', 'lena.fischer', 'kofi.mensah', 'rosa.diaz', 'tom.becker', 'aiko.sato', 'ben.carter', 'nadia.rahman', 'li.wei', 'sara.lopez', 'jon.park', 'mia.novak']
  .map((user, index) => ({ id:`claims-${user.split('.')[0]}`, user, ...(index < 9 ? { state:'Disconnected – hung', since:'1:42 PM' } : { state:'Active', hours:index - 7 }) }));
const HD_ITS02_OVERRIDES = {
  'HD-2171':{ shortDescription:'Badge printer won’t print, guest waiting',
    description:'Phone call from the front desk: "I’ve sent two visitor badges and nothing comes out. Two different visitors are standing here." Desk NS-WS-0101, printer RECEPTION-BADGE.',
    expectedResolution:'Reported: reception badge printer prints nothing; two visitors waiting. Tried: printer shows Ready with cards loaded; RECEPTION-BADGE was Paused with two good jobs; confirmed both are needed; resumed the queue. Result: both badges printed; Ines confirmed.',
    console:{ ...HD_ITS02_4C.console, arrivals:[],
      // The model customer note says "print queue", so it is not jargon here.
      notes:{ ...HD_ITS02_4C.console.notes, jargon:HD_ITS02_4C.console.notes.jargon.filter(word => word !== 'queue') },
      caller:{ name:'Ines Calder', style:'phone', questions:[
        { id:'connect', text:'May I connect to your computer?', reply:'Yes, go ahead.' },
        { id:'paper', text:'Does the printer itself show ready, with cards loaded?', reply:'Its little screen says Ready, and there are cards in it.' },
        { id:'both', text:'Do you still need both badges?', reply:'Yes, they’re for two different visitors.' },
        { id:'confirm', text:'Did both badges come out?', reply:'No, not both of them.', replyWhen:[{ when:{ machine:{ computer:'NS-WS-0101', path:['printQueues', 'RECEPTION-BADGE', 'printed', '1', 'document'], value:'Visitor badge' } }, reply:'Yes, both came out. Thank you!' }] },
      ] },
      machines:{ 'NS-WS-0101':{ ...HD_ITS02_4C.console.machines['NS-WS-0101'],
        printQueues:{ 'RECEPTION-BADGE':{ ...HD_ITS02_4C.console.machines['NS-WS-0101'].printQueues['RECEPTION-BADGE'], offline:false, paused:true,
          jobs:[31, 32].map(id => ({ id, document:'Visitor badge', pages:1, owner:'Ines Calder', status:'Spooling' })) } } } },
      feedback:[
        HD_ITS02_4C.console.feedback[0],
        { area:'Investigation', checks:[{ chat:['connect'], missing:'Ask Ines "May I connect to your computer?" before you work on NS-WS-0101.' }, { chat:['paper'], missing:'Ask Ines whether the printer shows ready with cards loaded.' }], good:'You asked before connecting, and checked the printer itself.', fix:'Ask Ines before you connect, ask whether the printer shows ready, then open the queue and read its state.' },
        { area:'Diagnosis', checks:[{ action:'printer-resume', missing:'Open the queue and read its state: it is Paused, and neither job shows an error.' }, { chat:['both'], missing:'Ask Ines whether both badges are still needed.' }], good:'A paused queue holding two good jobs.', fix:'The queue reads Paused and both jobs are good ones, for two visitors.' },
        { area:'Action', checks:[{ action:'printer-resume', missing:'Untick Pause Printing in the queue’s Printer menu.' }, { not:{ action:'job-cancel' }, missing:'Both badges are wanted, so nothing here needs deleting.' }, { not:{ action:'spooler-stop' }, missing:'The queue is paused, not stuck. It would come back paused.' }, { confirmed:'confirm', missing:'Ask Ines whether both badges came out.' }], good:'You resumed the queue, and both badges printed.', fix:'Resume the queue and confirm both badges came out. Cancel nothing: both are wanted.' },
        hdIts02Docs('Hi Ines, your badge printer is working again. Its print queue had been paused on your computer, so the badges were waiting. I restarted the queue and both came out. If it happens again, call us and we can clear it in a minute. – Riley, Northstar Service Desk'),
      ],
    } },
  'HD-2172':{ shortDescription:'My virtual desktop is a black screen', createdAt:'2026-08-18T13:46:00Z',
    description:'My work desktop is just black with a spinning circle. I have claims due at 5.',
    expectedResolution:'Reported: Ana Torres sees a black screen on her virtual desktop; claims due at 5:00. Tried: KB-0072; VDI-POOL-CLAIMS shows 9 of 13 sessions hung since 1:42 PM; Ana says two teammates have the same. No session logged off. Result: a pool problem, not one user. Next action: Server & Identity checks the pool; Service Desk updates Ana by 2:45 PM.',
    console:{ ...HD_ITS02_4D.console, now:'2026-08-18T13:48:00Z', resolutionCode:false,
      priorityCoach:{ impact:'2', urgency:'2', line:'More than one person is stuck (Impact 2), with claims due at 5 (Urgency 2): P3. A problem across a pool goes to Server & Identity.' },
      caller:{ name:'Ana Torres', style:'chat', questions:[
        { id:'others', text:'Is anyone else on your team stuck on a black screen?', reply:'Yes, Dev and Lena just said the same.' },
      ] },
      vdi:{ tier2Line:'Restart pool is a Tier 2 action. That drops the four people who are still working.', restartCritical:'That drops the four people who are still working.',
        pools:[{ name:'VDI-POOL-CLAIMS', logOffLine:'Nine sessions stopped at the same minute. One log-off won’t fix the pool, and she may lose unsaved work.', sessions:HD_ITS02_SESSIONS }] },
      comments:{ timeCheck:{ time:HD_M03_TIME, promise:HD_M03_PROMISE, promiseLine:'A fix time is not yours to promise: Server & Identity sets it. Say when Ana will hear from you.', noTimeLine:'Tell Ana when she will hear from you.' } },
      notes:{ parts:['reported', 'tried', 'result'], nextAction:true, jargon:['VDI', 'pool', 'VDI-POOL-CLAIMS', 'hung', 'host', 'KB-0072', 'Tier 1', 'Tier 2', 'P3', 'SLA'] },
      feedback:[
        { area:'Triage', checks:[{ priority:'P3', missing:'Set Impact 2 (a team is stuck) and Urgency 2. That makes the ticket P3.' }], good:'The priority is P3: more than one person is stuck.', fix:'Set Impact 2 (a team) and Urgency 2. The ticket is P3.' },
        { area:'Investigation', checks:[{ kb:'KB-0072', missing:'Search the KB for "virtual desktop black screen" or "VDI" and open KB-0072.' }, { chat:['others'], missing:'Ask Ana whether anyone else on her team is stuck.' }, { action:'vdi-viewed', missing:'Open Virtual Desktops from the ticket and check every session in VDI-POOL-CLAIMS.' }], good:'You looked at the whole pool before acting.', fix:'Open KB-0072, look at every session in VDI-POOL-CLAIMS and ask Ana about her team.' },
        { area:'Diagnosis', checks:[{ group:'Server & Identity', missing:'Nine of 13 sessions hung at the same minute: a pool problem, not Ana’s alone. Assign it to Server & Identity.' }], good:'A pool problem, not one user.', fix:'Nine of 13 sessions hung since 1:42 PM and teammates see the same: this is the pool.' },
        { area:'Action', checks:[{ group:'Server & Identity', missing:'Assign the ticket to Server & Identity with the pool’s name, the time and the count.' }, { not:{ action:'vdi-logoff' }, missing:'Nine sessions stopped at the same minute. One log-off won’t fix the pool, and she may lose unsaved work.' }, { not:{ action:'vdi-restart-refused' }, missing:'That drops the four people who are still working.' }], good:'You logged nobody off and handed the pool to Server & Identity.', fix:'Log nobody off (KB-0072). Set Impact 2 and assign the ticket to Server & Identity.' },
        hdIts02Docs('Hi Ana, you’re not the only one. Several work desktops on your team stopped at the same time, so our server team is looking at it now. Please leave the window open and don’t sign out. I’ll message you by 2:45 with news, well before your 5:00 deadline. – Riley, Northstar Service Desk', [{ commentTime:true, missing:'Tell Ana when she will hear from you.' }], 'Reported / Tried / Result / Next action'),
      ],
    } },
};
HD_PRACTICE_SETS['its-02'].parts2 = {
  users:HD_ITS02_USERS, computers:HD_ITS02_COMPUTERS, kbArticles:HD_ITS02_KB_ARTICLES, ticketOverrides:HD_ITS02_OVERRIDES,
  tickets:HD_ITS02_NEW_PRACTICE, complete:HD_ITS02_NEW_PRACTICE,
  // 4-D (HD-2172) ends with Server & Identity, not Resolved.
  done:{ 'HD-2172':[{ group:'Server & Identity' }, { note:true }] },
};

// BEGIN Module 12 Prove It fixtures (only HD_PROVE_SHIFTS['its-12'] reads these;
// no practice ticket, set or coach names anything in this block).
// The people the capstone shift adds to the directory. Jonah Pryce and Victor
// Hale are the records Modules 9 and 10 already hold, copied here unchanged.
const HD_ITS12_USERS = [
  { id:'u-1109', employeeId:'E-71109', phone:'ext. 4930', name:'Ava Robinson', username:'arobinson', email:'ava.robinson@northstar.example', department:'Finance', title:'Finance Manager', ou:'OU=Finance,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:17, groups:['GG-Finance-Users', 'GG-Finance-Contributors'], manager:'Dana Whitfield', mfa:'Registered' },
  { id:'u-1110', employeeId:'E-71110', phone:'ext. 4931 · mobile 407-555-0148', name:'Owen Brooks', username:'obrooks', email:'owen.brooks@northstar.example', department:'Human Resources', title:'Benefits Coordinator', ou:'OU=Human Resources,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:26, groups:['GG-HR-Users', 'GG-HR-Contributors'], manager:'Dana Whitfield', mfa:'Registered' },
  { id:'u-1111', employeeId:'E-71111', phone:'ext. 4932', name:'Grace Kimball', username:'gkimball', email:'grace.kimball@northstar.example', department:'Human Resources', title:'HR Assistant', ou:'OU=Human Resources,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:38, groups:['GG-HR-Users'], manager:'Owen Brooks', mfa:'Registered' },
  { id:'u-1034', employeeId:'E-71034', phone:'ext. 4933', name:'Carla Rivas', username:'crivas', email:'carla.rivas@northstar.example', department:'Finance', title:'Accounts Payable Supervisor', ou:'OU=Finance,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:19, groups:['GG-Finance-Users', 'GG-Finance-Contributors'], manager:'Ava Robinson', mfa:'Registered' },
  { ...HD_ITS04_USERS.find(user => user.id === 'u-1040') },
  { ...HD_ITS08_USERS.find(user => user.id === 'u-1102') },
  { id:'svc-northsched', employeeId:'', phone:'', name:'NorthSched service account', username:'svc-northsched', email:'', department:'Server & Identity', title:'Service account', ou:'OU=Service Accounts,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:6, groups:[], manager:'', mfa:'Not applicable' },
];
const HD_ITS12_COMPUTERS = [
  { name:'NS-LT-0462', user:'Owen Brooks', os:'Windows 11 Enterprise 24H2', ip:'10.20.70.162', ou:'OU=Human Resources,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'1 minute ago', health:'Healthy' },
];
const HD_ITS12_CHANGES = [
  { number:'CHG-7804', when:'Today 03:00', what:'Monthly patching – application servers', who:'M. Osei', state:'Completed', ci:'NS-APP02', details:'Monthly Windows updates installed on the application servers out of hours. NS-APP02 restarted at 03:02. Completed with no errors reported.' },
  { number:'CHG-7788', when:'5 days ago 20:30', what:'Refresh the NS-DHCP01 scope backup job', who:'M. Osei', state:'Completed', ci:'NS-DHCP01', details:'The nightly scope backup now runs at 02:00. A test restore worked.' },
  { number:'CHG-7779', when:'8 days ago 19:45', what:'Add 4 GB of memory to NS-DC02', who:'M. Osei', state:'Completed', ci:'NS-DC02', details:'Memory added out of hours. No change to roles or services.' },
];
// The mail the Finance Manager received, as the inspector shows it: plain text,
// nothing in it can be opened.
const HD_ITS12_MAIL = {
  open:['m-harbor-remit'],
  messages:{ 'm-harbor-remit':{
    from:{ name:'Harbor Packaging Accounts', address:'accounts@harborpackagng.example' }, replyTo:{ name:'Harbor Packaging Accounts', address:'harbor.ap.dept@freemail.example' }, returnPath:'accounts@harborpackagng.example',
    to:['Ava Robinson <ava.robinson@northstar.example>'], date:'Today 07:41', subject:'Updated remittance details – effective immediately',
    auth:{ spf:'pass', dkim:'pass', dmarc:'pass' }, authFrom:'harborpackagng.example',
    body:'Hello Ava,\nOur banking arrangements have changed. Please use the account in the attached letter for all payments to Harbor Packaging from today.\nThank you for your prompt attention.\nHarbor Packaging Accounts',
    attachments:[{ name:'New_Bank_Letter.pdf', type:'PDF' }],
    links:[],
  } },
  trace:[{ message:'m-harbor-remit', sender:'accounts@harborpackagng.example', subject:'Updated remittance details – effective immediately', recipient:'Ava Robinson', delivered:'Today 07:41', status:'Delivered' }],
  mailboxes:{ 'u-1109':{ address:'ava.robinson@northstar.example', rules:[], audit:[] } },
  report:{ 'm-harbor-remit':{ by:'u-1109' } },
};
// An account's status fields; every capstone person has the same shape.
function hdIts12Account(daysAgo, extra) {
  return { locked:false, accountExpires:'Never', passwordExpired:false, passwordLastSet:`${daysAgo} days ago`, passwordAge:daysAgo, lastBadPassword:'None', sspr:'Registered', ...extra };
}
// "Message another team": the same teams on every ticket, each with the same
// plain message; a team's scripted reply is given by id, any other says "Received."
function hdIts12Teams(number, replies) {
  return [['t1', 'Desktop Support (Tier 2)'], ['t2', 'Security Operations (SOC)'], ['t3', 'Server & Identity'], ['t4', 'Messaging & Collaboration'], ['t5', 'Network Operations'], ['t6', 'Finance (Carla Rivas)'], ['t7', 'Human Resources']]
    .map(([id, to]) => ({ id, to, text:`Please review ${number}: the details are in its work notes.`, reply:(replies && replies[id]) || 'Received.' }));
}
// END Module 12 Prove It fixtures.

/* Prove It shifts, by module key. A Prove shift opens with only its own
 * ticket(s) and fixtures, never added to a Practice shift (hdFreshState()
 * builds Practice from HD_TICKET_TEMPLATES only; bin/its-curriculum-check.js
 * checks that these tickets, computers and KB articles stay out of Practice).
 * Only what the student sees lives here: no expected values. Option lists
 * are alphabetical and shuffled per student when the shift starts. */
const HD_PROVE_SHIFTS = {
  'its-01': {
    labKey: 'lab-its-01-prove-it',
    rubricVersion: 'hdesk-its-01-prove-v2',
    selectedComputer: 'NS-LT-0122',
    tickets: [{
      id: 'HD-2125', title: 'Admin rights "just for today"',
      requester: 'Evan Parker', requesterTitle: 'Payroll Specialist', department: 'Finance',
      device: 'NS-LT-0122', cc: 'Ava Robinson (manager)', createdMinutesAgo: 25,
      // The student takes it with Assign to me (In Progress), as on the
      // Module 1 practice tickets. A draft saved before 2026-11-20 keeps
      // Assigned / Riley Morgan, which counts as assigned (ui/helpdesk.js).
      status: 'New', assignedTechnician: 'Unassigned',
      description: 'I’ve moved to the Payroll desk on the 3rd floor and need the Finance printer. The driver install asks for admin rights, so can you make me a local admin just for today? Ava is CC’d and says it’s fine.',
      conversation: [
        { from: 'Ava Robinson', role: 'Manager, Finance · CC', text: 'Approved, give him whatever he needs.' },
      ],
      categoryOptions: ['Incident', 'Security Incident', 'Service Request'],
      typeOptions: ['Access request', 'Account lockout', 'Hardware', 'Network / connectivity', 'Printer', 'Software installation'],
      // Module 1: set for the student, shown read-only and never scored.
      preset: { category: 'Service Request', type: 'Access request', priority: 'P3' },
      // The only console feature a Prove ticket can turn on (ui/helpdesk.js
      // hdConsole): a knowledge base search, recorded for the instructor.
      console: { kb: true },
      diagnosisOptions: ['Out of policy', 'Printer driver fault', 'Standard request, approved', 'Standard request, needs approval'],
      // Module 1 skills only: no print-server, policy-refresh or command steps.
      // Ids are new for this version, so an earlier attempt's steps never
      // land on different wording.
      pathPool: [
        { id: 'm1', text: 'Ask Evan what changed and what he needs to print' },
        { id: 'm2', text: 'Search the knowledge base for the policy on admin rights' },
        { id: 'm3', text: 'Verify Evan per KB-0024 (call back on the directory number and confirm his employee ID)' },
        { id: 'm4', text: 'Add the printer from Settings › Printers & scanners › Add device, with no admin rights' },
        { id: 'm5', text: 'Confirm with Evan that the printer is added and prints' },
        { id: 'm6', text: 'Explain that only a Cybersecurity exception request can approve admin rights, not his manager' },
        { id: 'm7', text: 'Accept Ava’s approval and grant admin rights for the day' },
        { id: 'm8', text: 'Add Evan to local Administrators for the day' },
        { id: 'm9', text: 'Type the support admin password into his prompt' },
        { id: 'm10', text: 'Escalate to Tier 2 as a printer fault' },
      ],
    }],
    computers: [
      { name:'NS-LT-0122', user:'Evan Parker', os:'Windows 11 Enterprise 24H2', ip:'10.20.20.122', ou:'OU=Finance,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'1 minute ago', health:'Healthy', uptimeDays:9 },
    ],
    // Simulated machine state the shell reads and changes.
    machines: {
      'NS-LT-0122': {
        printers: ['Microsoft Print to PDF'],
        pendingPolicyPrinters: [],
        localAdministrators: ['NORTHSTAR\\Domain Admins', 'NS-LT-0122\\MNT-Support'],
        spooler: 'Running',
      },
    },
    // Printers a laptop's Settings › Printers & scanners › Add device can add
    // without admin rights (ui/helpdesk.js), for users in the printer's group.
    settingsPrinters: {
      'NS-LT-0122': ['\\\\NS-PRINT01\\NS-FIN-PRN01'],
    },
    kbArticles: [
      { id:'KB-0058', title:'Local administrator rights on managed devices', category:'Endpoint policy', updated:'2026-11-10', audience:'All Support', summary:'Local admin rights are never granted to standard users. Exceptions need a Cybersecurity exception request, and a manager can’t approve one. Finance printers are added from Settings › Printers & scanners › Add device. No admin rights are needed.' },
    ],
    serverOverrides: {
      'NS-PRINT01': { status:'Online', service:'Print Spooler running · queues published' },
    },
    // Event Viewer entries from these computers belong to other tickets' stories.
    hideEventsFrom: ['NS-PRINT01'],
  },
  /* Module 2 (key its-10): the queue shift. Six short tickets on a fixed
   * Monday 08:05 shift clock (ui/helpdesk.js queue Prove mode). The student
   * sets Impact, Urgency and Class on each, links tickets about one outage,
   * puts the queue in work order, writes reasons and rewrites the ticket
   * marked `rewrite`. The queue and the ticket show only the INC number.
   * `arrives` keeps a ticket out of the queue until the student has triaged
   * `afterTriaged` tickets or `afterMinutes` real minutes have passed since
   * the attempt started; it is created at the shift clock. Only what the
   * student sees lives here: no expected values. */
  'its-10': {
    title: 'Assessment Lab',
    labKey: 'lab-its-10-prove-it',
    rubricVersion: 'hdesk-its-10-prove-v1',
    queue: true,
    now: '2026-08-17T08:05:00Z',
    timeBoxMinutes: 20,
    tickets: [
      { id: 'HD-2137', number: 'INC0010462', title: 'Warehouse can\'t print labels or scan',
        requester: 'Monica Hall', requesterTitle: 'Logistics Manager', department: 'Logistics', createdAt: '2026-08-17T07:40:00Z', contactType: 'Phone',
        description: 'Nobody at the warehouse can print shipping labels or scan. We’re doing it on paper. Trucks leave at 11.',
        conversation: [
          { from: 'Monica Hall', role: 'Logistics Manager', text: 'It’s all of dock A: every handheld scanner and both label printers. It started around 07:40.' },
        ] },
      { id: 'HD-2138', number: 'INC0010465', title: 'scanner says no network', rewrite: true,
        requester: 'Elena Ruiz', requesterTitle: 'Logistics Coordinator', department: 'Logistics', createdAt: '2026-08-17T07:52:00Z', contactType: 'Chat',
        description: 'scanner says no network',
        conversation: [
          { from: 'Elena Ruiz', role: 'Logistics Coordinator', text: 'It’s my handheld, HS-14, at dock A. The screen says "No network", since about 07:40. I restarted it and got the same thing. We’re picking orders on paper for now.' },
        ] },
      { id: 'HD-2139', number: 'INC0010464', title: 'Payroll export to the bank failed',
        requester: 'Evan Parker', requesterTitle: 'Payroll Specialist', department: 'Finance', contactType: 'Chat',
        arrives: { afterTriaged: 3, afterMinutes: 8 },
        description: 'Quick question, no rush: the payroll export to the bank failed with \'cannot connect to server\'. Payroll is due at noon.',
        conversation: [] },
      { id: 'SR-2140', number: 'INC0010460', title: 'Visio install',
        requester: 'Grace Kim', requesterTitle: 'Recruiting Coordinator', department: 'Human Resources', createdAt: '2026-08-17T07:51:00Z', contactType: 'Self-service',
        description: 'Can I get Visio installed? My manager approved it.',
        conversation: [] },
      { id: 'HD-2141', number: 'INC0010463', title: 'Second monitor flickering',
        requester: 'Dina Foster', requesterTitle: 'Executive Assistant', department: 'Executive Office', createdAt: '2026-08-17T07:53:00Z', contactType: 'Email',
        description: 'URGENT!!! My second monitor keeps flickering. Please fix ASAP.',
        conversation: [
          { from: 'Dina Foster', role: 'Executive Assistant', text: 'It’s only the second screen. My laptop screen is fine and I can keep working on it.' },
        ] },
      { id: 'SEC-2142', number: 'INC0010461', title: 'Text from "IT" about MFA',
        requester: 'Jordan Bell', requesterTitle: 'Financial Analyst', department: 'Finance', createdAt: '2026-08-17T07:55:00Z', contactType: 'Phone',
        description: 'Got a text from \'IT\' saying re-register MFA or lose access. I tapped the link, it looked weird, I closed it. Didn’t type anything.',
        conversation: [] },
    ],
  },
  /* Module 3 (key its-11): one ticket on a fixed Tuesday 10:15 shift clock,
   * worked on Module 1's one-ticket Prove form with Module 3's extra parts
   * (ui/helpdesk.js): the student sets Class, Category, Impact and Urgency
   * (Priority calculates) and the assignment group, opens the earlier calls
   * and the evidence cards (each opening is recorded), and writes a
   * key-finding note, the handoff note, the customer update and a KB draft.
   * A Warm handoff control logs a call to the chosen group. No typed commands
   * and no SLA bar. Screens show the INC number only. Only what the student
   * sees lives here: no expected values. */
  'its-11': {
    title: 'Prove It: Independent Ticket',
    labKey: 'lab-its-11-prove-it',
    rubricVersion: 'hdesk-its-11-prove-v1',
    now: '2026-08-18T10:15:00Z',
    timeBoxMinutes: 30,
    selectedComputer: 'NS-LT-0190',
    tickets: [{
      id: 'HD-2133', number: 'INC0010402', title: 'NorthLedger won\'t open on new laptop',
      requester: 'Jordan Bell', requesterTitle: 'Financial Analyst', department: 'Finance',
      device: 'NS-LT-0190', cc: '', contactType: 'Phone', createdAt: '2026-08-14T09:20:00Z',
      status: 'New', assignedTechnician: 'Unassigned',
      description: 'This is my THIRD call. Month-end close is tomorrow at 9 and I still can’t run my reports. Someone promised me yesterday it would be fixed by end of day. I need a real answer, not another \'we’re looking into it\'.',
      conversation: [],
      // The student sets Class, Category, Impact and Urgency (Priority is
      // Impact x Urgency) and the assignment group (ui/helpdesk.js).
      matrix: true,
      categoryOptions: ['Account / access', 'Application', 'Hardware', 'Network', 'Security'],
      // Earlier calls on this ticket. Each opens on its own and is recorded.
      history: [
        { id: 'fri', title: 'Friday · first call', author: 'Service Desk', text: 'New laptop NS-LT-0190: Outlook and the Finance drive weren’t set up. Fixed both.' },
        { id: 'mon', title: 'Monday · second call', author: 'Service Desk', text: 'NorthLedger won’t open. Reinstalled NorthLedger from Software Center. Told the user it would be fixed by end of day.' },
      ],
      // Read-only evidence cards, given in place of commands (no reading has
      // taught one). Each opens on its own and is recorded.
      evidence: [
        { id: 'northledger', title: 'NorthLedger on NS-LT-0190', lines: ['Required runtime NLRuntime 6 not found. Contact your administrator.'] },
        { id: 'software-center', title: 'Software Center on NS-LT-0190', lines: ['NorthLedger 2026.2: Succeeded', 'NLRuntime 6: Failed', 'Install type: device-wide'],
          notes: ['A runtime is an add-on a program needs before it will start.', 'A device-wide install changes the laptop for every user.'] },
        { id: 'finance-laptops', title: 'Other Finance laptops', lines: ['Finance laptops set up before this month run NorthLedger normally. NS-LT-0190 has the new standard setup that new laptops get.'] },
        { id: 'loaners', title: 'Service Desk loaner pool', lines: ['2 laptops with the earlier setup are available today. NorthLedger runs on them.'] },
      ],
      diagnosisOptions: ['Account permissions', 'NorthLedger server down', 'Runtime missing on the new laptop setup', 'User needs training'],
      // Ids are this ticket's own, so no other Prove It's steps land on them.
      pathPool: [
        { id: 'q1', text: 'Read both earlier calls on the ticket before answering Jordan' },
        { id: 'q2', text: 'Reproduce the error on NS-LT-0190' },
        { id: 'q3', text: 'Check the Software Center install status' },
        { id: 'q4', text: 'Confirm that older Finance laptops run NorthLedger' },
        { id: 'q5', text: 'Escalate the ticket' },
        { id: 'q6', text: 'Offer a loaner laptop' },
        { id: 'q7', text: 'Reinstall NorthLedger from Software Center again' },
      ],
      // Module 3's writing boxes beside the work note and the reply.
      labels: { resolutionNote: 'Handoff note', resolutionHint: 'Reported / Tried / Result / Next action, for the team that takes it next', userReply: 'Customer update' },
      writing: {
        keyFinding: { label: 'Key finding', hint: 'One or two sentences: what you found and why it matters.', rows: 3, max: 600 },
        kbDraft: { label: 'KB draft: NorthLedger won’t open on a new Finance laptop', hint: 'Symptom, cause, fix or workaround, result and owner.', rows: 6, max: 4000 },
      },
      warmHandoff: true,
    }],
    computers: [
      { name:'NS-LT-0190', user:'Jordan Bell', os:'Windows 11 Enterprise 24H2', ip:'10.20.20.190', ou:'OU=Finance,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'1 minute ago', health:'Healthy', uptimeDays:4 },
    ],
    machines: {},
  },
  /* Module 4 (key its-02): one ticket on a fixed Wednesday 09:40 shift clock,
   * on Module 3's one-ticket form (matrix fields) with Module 4's typed
   * commands and printer screens on two dock B stations (machine state below;
   * ui/helpdesk.js "Machine-state console features"). machineTools shows every
   * tool on both stations, and every queue offers a driver from the
   * manufacturer's website, so neither points at the case. printerSummary: the
   * package carries each queue's port, driver and paper size on the selected
   * computer (ui/helpdesk.js hdProvePrinterSummary). Theo's reply arrives once
   * the first job prints from his queue. Only what the student sees lives
   * here: no expected values. */
  'its-02': {
    title: 'Prove It: Independent Ticket',
    labKey: 'lab-its-02-prove-it',
    rubricVersion: 'hdesk-its-02-prove-v1',
    now: '2026-08-19T09:40:00Z',
    timeBoxMinutes: 20,
    selectedComputer: 'NS-WH-PC07',
    machineTools: true,
    printerSummary: true,
    tickets: [{
      id: 'HD-2136', number: 'INC0010499', title: 'Label printer says Offline',
      requester: 'Theo Grant', requesterTitle: 'Logistics Coordinator', department: 'Logistics',
      device: 'NS-WH-PC07', cc: '', contactType: 'Phone', createdAt: '2026-08-19T09:36:00Z',
      status: 'New', assignedTechnician: 'Unassigned',
      description: 'The label printer at dock B says Offline on my PC. The printer itself says Ready. We ship at 11.',
      conversation: [],
      matrix: true,
      categoryOptions: ['Account / access', 'Docking station', 'Network', 'Printer', 'Software'],
      // The knowledge base search, and Theo's reply once a job prints from
      // his queue while the paper is still the size the update set (the only
      // console features a Prove ticket can turn on).
      console: {
        kb: true,
        arrivals: [{ id: 'theo-printed', from: 'Theo Grant', text: 'It printed! But the barcode is cut off at the bottom.',
          when: { all: [
            { machine: { computer: 'NS-WH-PC07', path: ['printQueues', 'NS-WH-LABEL02', 'printed', '0', 'owner'], value: 'Theo Grant' } },
            { machine: { computer: 'NS-WH-PC07', path: ['printQueues', 'NS-WH-LABEL02', 'media'], value: '4 × 3 in' } },
          ] } }],
      },
      // Read-only evidence cards. Each opens on its own and is recorded.
      evidence: [
        { id: 'windows-update', title: 'Windows Update history on NS-WH-PC07', lines: ['ZetaLabel ZT driver 5.1: installed today 02:10'], notes: ['Windows Update can install a newer printer driver by itself.'] },
        { id: 'software-catalog', title: 'Software Catalog: label printer drivers', lines: ['NS-WH-LABEL02: approved driver ZetaLabel ZT 4.6'], notes: ['Install printer drivers only from the catalog.'] },
        { id: 'asset-record', title: 'Asset record: NS-WH-LABEL02', lines: ['Location: warehouse dock B', 'Connection: direct IP, Standard TCP/IP port, address 10.20.30.15', 'Labels: 4 × 6 in'] },
        { id: 'label-stock', title: 'Label stock at dock B', lines: ['Loaded roll: about half full', '3 spare rolls of 4 × 6 in labels on the shelf'] },
      ],
      diagnosisOptions: ['Driver update changed the printer port', 'Network outage on dock B', 'Print server spooler crash', 'Printer out of labels'],
      // Ids are this ticket's own, so no other Prove It's steps land on them.
      pathPool: [
        // Action-level wording with no values, so the list never states the fix.
        { id: 'w1', text: 'Check whether the other dock B station prints' },
        { id: 'w2', text: 'Ping the printer' },
        { id: 'w3', text: 'Check the printer’s port' },
        { id: 'w4', text: 'Check what changed on the computer recently' },
        { id: 'w5', text: 'Change the printer’s port' },
        { id: 'w6', text: 'Change the printer’s driver' },
        { id: 'w7', text: 'Change the paper size and print a test label' },
        { id: 'w8', text: 'Confirm with Theo that the labels scan' },
        { id: 'w9', text: 'Restart the print server’s spooler' },
        { id: 'w10', text: 'Replace the label roll' },
        { id: 'w11', text: 'Delete the queued shipping labels to clear the queue' },
        { id: 'w12', text: 'Install a driver downloaded from the manufacturer’s website' },
        { id: 'w13', text: 'Restart Theo’s computer' },
        { id: 'w14', text: 'Update the printer’s driver to the newest version' },
      ],
    }],
    computers: [
      { name:'NS-WH-PC07', user:'Theo Grant', os:'Windows 11 Enterprise 24H2', ip:'10.20.30.107', ou:'OU=Logistics,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'1 minute ago', health:'Healthy', uptimeDays:6 },
      { name:'NS-WH-PC08', user:'Dock B shared station', os:'Windows 11 Enterprise 24H2', ip:'10.20.30.108', ou:'OU=Logistics,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'1 minute ago', health:'Healthy', uptimeDays:6 },
    ],
    // Both dock B stations print to NS-WH-LABEL02 directly (no print server).
    machines: {
      'NS-WH-PC07': {
        printers: ['Microsoft Print to PDF', 'NS-WH-LABEL02'], pendingPolicyPrinters: [], localAdministrators: ['NORTHSTAR\\Domain Admins', 'NS-WH-PC07\\MNT-Support'],
        computer: { ip:'10.20.30.107', health:'Healthy' },
        spooler: 'Running',
        ports: [{ name:'WSD-7f3a', type:'WSD', works:false }, { name:'IP_10.20.30.15', type:'Standard TCP/IP', address:'10.20.30.15' }],
        driverCatalog: ['ZetaLabel ZT 4.6', 'Generic / Text Only'],
        reachable: { '10.20.30.15':[9100] },
        printQueues: {
          'NS-WH-LABEL02': { port:'WSD-7f3a', driver:'ZetaLabel ZT 5.1', drivers:['ZetaLabel ZT 5.1'], outsideDriver:'ZetaLabel ZT 5.2 (manufacturer download)',
            media:'4 × 3 in', mediaSizes:['4 × 3 in', '4 × 6 in', 'Letter'], offline:false, paused:false, printed:[],
            jobs: Array.from({ length:14 }, (_, i) => ({ id:401 + i, document:`Shipping label ${String(8811 + i)}`, pages:1, owner:'Theo Grant', status:'Spooling' })) },
        },
      },
      'NS-WH-PC08': {
        printers: ['Microsoft Print to PDF', 'NS-WH-LABEL02'], pendingPolicyPrinters: [], localAdministrators: ['NORTHSTAR\\Domain Admins', 'NS-WH-PC08\\MNT-Support'],
        computer: { ip:'10.20.30.108', health:'Healthy' },
        spooler: 'Running',
        ports: [{ name:'IP_10.20.30.15', type:'Standard TCP/IP', address:'10.20.30.15' }],
        driverCatalog: ['ZetaLabel ZT 4.6', 'Generic / Text Only'],
        reachable: { '10.20.30.15':[9100] },
        printQueues: {
          'NS-WH-LABEL02': { port:'IP_10.20.30.15', driver:'ZetaLabel ZT 4.6', drivers:['ZetaLabel ZT 4.6'], outsideDriver:'ZetaLabel ZT 5.2 (manufacturer download)',
            media:'4 × 6 in', mediaSizes:['4 × 3 in', '4 × 6 in', 'Letter'], offline:false, paused:false, jobs:[],
            printed: [{ document:'Shipping label 8807', pages:1, owner:'Dock B shared station' }, { document:'Shipping label 8808', pages:1, owner:'Dock B shared station' }] },
        },
      },
    },
  },
  // BEGIN Module 5 Prove It shift (tests/hdesk-m05-guided-lab.test.js skips
  // this block, the only place its ticket's names may appear).
  /* Module 5 (key its-03): one ticket on a fixed Monday 09:05 shift clock, on
   * Module 3's one-ticket form (matrix fields), worked on one laptop with
   * Module 5's Windows tool screens (ui/helpdesk.js "Windows client tools").
   * machineTools shows the same tools a Module 5 computer has, so the buttons
   * don't point at the case. windowsSummary: the package carries each startup
   * app's status, the installed apps, the restarts and the boot time
   * (ui/helpdesk.js hdProveWindowsSummary). The fast boot after a Restart
   * waits for the startup app named in bootSecondsAfterFixNeeds to be off.
   * Version 2 (2026-12-28) adds Services, Task Scheduler, Settings › Time &
   * language, typed commands and the user's answers in chat; the summary
   * carries the services, tasks and clock too.
   * Only what the student sees lives here: no expected values. */
  'its-03': {
    title: 'Prove It: Independent Ticket',
    labKey: 'lab-its-03-prove-it',
    rubricVersion: 'hdesk-its-03-prove-v2',
    now: '2026-08-24T09:05:00Z',
    timeBoxMinutes: 20,
    selectedComputer: 'NS-LT-0102',
    machineTools: true,
    windowsSummary: true,
    hideEventsFrom: ['NS-LT-0081'],
    catalog: [...HD_ITS03_CATALOG, { name:'PDF Studio Enterprise', publisher:'Northstar IT', note:'Approved PDF editor and viewer' }, { name:'Northstar Recruiting', publisher:'Northstar IT' }],
    tickets: [{
      id: 'HD-2126', number: 'INC0010485', title: 'Laptop takes 10 minutes to start',
      requester: 'Grace Kim', requesterTitle: 'Recruiting Coordinator', department: 'Human Resources',
      device: 'NS-LT-0102', cc: '', contactType: 'Self-service', createdAt: '2026-08-24T08:58:00Z',
      status: 'New', assignedTechnician: 'Unassigned',
      description: 'Since last Tuesday my laptop takes about 10 minutes to start. The clock has been running slow since then too, and I was late to an interview this morning. I have interviews all afternoon.',
      conversation: [],
      matrix: true,
      categoryOptions: ['Account / access', 'Hardware', 'Network', 'Printer', 'Software'],
      // The four note parts the Module 2 standard names, for every ticket.
      labels: { resolutionHint: 'Reported / Tried / Result / Next action' },
      // The knowledge base search and the chat with the user. Every question
      // gets a reply; none costs anything.
      console: {
        kb: true,
        caller: { name: 'Grace Kim', style: 'chat', questions: [
          { id: 'q1', text: 'When did the slow start begin?', reply: 'It started last Tuesday.' },
          { id: 'q2', text: 'Is any other laptop in HR slow?', reply: 'No other HR laptop is slow.' },
          { id: 'q3', text: 'Have you installed anything new?', reply: 'I did install a free PDF tool last week, to sign a form.' },
        ] },
      },
      // Read-only evidence cards. Each opens on its own and is recorded.
      evidence: [
        { id: 'windows-security', title: 'Windows Security on NS-LT-0102', lines: ['Last quick scan: today 08:52', 'Current threats: none found', 'Virus & threat protection: on'] },
        { id: 'hr-laptops', title: 'Endpoint report: Human Resources laptops', lines: ['Start-up time this week, 6 other HR laptops: 41 to 55 seconds', 'NS-LT-0102: about 10 minutes since last Tuesday'] },
      ],
      diagnosisOptions: ['Failing hard drive', 'Pending Windows Update', 'Unapproved startup application', 'Malware infection', 'Failing motherboard battery'],
      // Ids are this ticket's own, so no other Prove It's steps land on them.
      pathPool: [
        // Action-level wording with no names or values, and other-direction
        // steps mixed in, so the list isn't a plan of the fix.
        { id: 'p1', text: 'Ask Grace when it started and whether other laptops are affected' },
        { id: 'p2', text: 'Review the startup apps in Task Manager' },
        { id: 'p3', text: 'Check Event Viewer for errors' },
        { id: 'p4', text: 'Compare the installed apps with the Software Catalog' },
        { id: 'p5', text: 'Remove an app from the laptop' },
        { id: 'p6', text: 'Restart and compare the boot time' },
        { id: 'p7', text: 'Run Disk Cleanup' },
        { id: 'p8', text: 'Check the Wi-Fi signal' },
        { id: 'p9', text: 'Delete unfamiliar files from C:\\Windows\\System32' },
        { id: 'p10', text: 'Reset or reinstall Windows' },
        { id: 'p11', text: 'Run a full malware scan' },
        { id: 'p12', text: 'Install the latest Windows updates' },
        { id: 'p13', text: 'Update the laptop’s drivers' },
        { id: 'p14', text: 'Confirm the computer’s name and the signed-in user' },
        { id: 'p15', text: 'Check the Windows services' },
        { id: 'p16', text: 'Sync the clock in Settings' },
        { id: 'p17', text: 'Check Task Scheduler' },
        { id: 'p18', text: 'Change a service’s Startup type' },
        { id: 'p19', text: 'Disable a scheduled task' },
        { id: 'p20', text: 'Ask Desktop Support to replace the motherboard battery' },
        { id: 'p21', text: 'Turn off fast startup' },
      ],
    }],
    computers: [
      { name:'NS-LT-0102', user:'Grace Kim', os:'Windows 11 Enterprise 24H2', ip:'10.20.70.102', ou:'OU=Human Resources,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'1 minute ago', health:'Healthy', uptimeDays:0 },
    ],
    machines: {
      'NS-LT-0102': {
        computer: { ip:'10.20.70.102', health:'Healthy' },
        processes: [
          { name:'Microsoft Teams', cpu:4, memory:540, disk:0.6 },
          { name:'Microsoft Edge', cpu:3, memory:720, disk:0.4 },
          { name:'Microsoft Outlook', cpu:1, memory:310, disk:0.3 },
          { name:'Antimalware Service Executable', cpu:1, memory:190, disk:0.2 },
          { name:'Windows Explorer', cpu:1, memory:150, disk:0.1 },
          { name:'System', cpu:0, memory:20, disk:0.1 },
        ],
        performance: { cpu:7, memory:44, disk:2 },
        startupApps: [
          { name:'Microsoft Teams', publisher:'Microsoft Corporation', verified:true, status:'Enabled', impact:'High' },
          { name:'Microsoft OneDrive', publisher:'Microsoft Corporation', verified:true, status:'Enabled', impact:'Medium' },
          { name:'QuickPDF Updater', publisher:'', verified:false, status:'Enabled', impact:'High', command:'"C:\\Users\\gkim\\AppData\\Local\\QuickPDF\\QPUpdater.exe" /background', location:'HKU\\S-1-5-21\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run' },
          { name:'Windows Security notification icon', publisher:'Microsoft Corporation', verified:true, status:'Enabled', impact:'Low' },
        ],
        storage: { drive:'C:', sizeGb:476, freeGb:290.4,
          categories:[{ name:'Apps & features', gb:71 }, { name:'Documents', gb:48 }, { name:'System & reserved', gb:54 }, { name:'Other', gb:12.6 }],
          temporaryFiles:[{ id:'temp', name:'Temporary files', gb:1.4 }, { id:'recycle', name:'Recycle Bin', gb:0.6, recycleBin:true }],
          driveHealth:'Good' },
        updates: { lastInstalledDaysAgo:12, restartRequired:false, pending:null,
          history:[{ kb:'KB5099101', name:'2026-08 Cumulative Update for Windows 11', date:'8/12/2026', status:'Successfully installed', description:'Security Update' }, { kb:'KB5098807', name:'2026-07 Cumulative Update for Windows 11', date:'7/15/2026', status:'Successfully installed', description:'Security Update' }] },
        uptimeDays:0, bootSeconds:612, bootTime:'Today 08:41', bootSecondsAfterFix:51, bootSecondsAfterFixNeeds:{ startupOff:['QuickPDF Updater'] },
        commandLine: true,
        serviceControl: true,
        services: [
          { name:'Audiosrv', displayName:'Windows Audio', status:'Running', startup:'Automatic' },
          { name:'Dnscache', displayName:'DNS Client', status:'Running', startup:'Automatic', triggerStart:true },
          { name:'Spooler', displayName:'Print Spooler', status:'Running', startup:'Automatic' },
          { name:'W32Time', displayName:'Windows Time', status:'Stopped', startup:'Disabled', triggerStart:true },
          { name:'WinDefend', displayName:'Microsoft Defender Antivirus Service', status:'Running', startup:'Automatic' },
          { name:'WSearch', displayName:'Windows Search', status:'Running', startup:'Automatic (Delayed Start)' },
          { name:'wuauserv', displayName:'Windows Update', status:'Running', startup:'Manual', triggerStart:true },
        ],
        taskScheduler: true,
        scheduledTasks: [
          { name:'OneDrive Standalone Update Task', path:'\\', state:'Ready', runAs:'NORTHSTAR\\gkim', trigger:'Daily at 10:00 AM', lastRun:'8/21/2026 10:00 AM', lastResult:'0x0' },
          { name:'QuickPDF Update Check', path:'\\', state:'Ready', runAs:'NORTHSTAR\\gkim', trigger:'At log on', lastRun:'8/24/2026 8:41 AM', lastResult:'0x0' },
        ],
        timeLanguage: { setAutomatically:true, timeZone:'(UTC-05:00) Eastern Time (US & Canada)', keyboards:['English (United States)'] },
        clock: { offsetMinutes:-9, lastSyncMinutesAgo:8460 },
        installedApps: [
          { name:'Microsoft Teams', publisher:'Microsoft Corporation', version:'24295.605', installed:'1/13/2026', startup:'Microsoft Teams' },
          { name:'Microsoft OneDrive', publisher:'Microsoft Corporation', version:'25.150.0', installed:'1/13/2026', startup:'Microsoft OneDrive' },
          { name:'Windows Security', publisher:'Microsoft Corporation', version:'1.0', installed:'1/13/2026', startup:'Windows Security notification icon' },
          { name:'Microsoft Edge', publisher:'Microsoft Corporation', version:'139.0.3405.86', installed:'1/13/2026' },
          { name:'Microsoft Outlook', publisher:'Microsoft Corporation', version:'16.0.18025', installed:'1/13/2026' },
          { name:'Microsoft Word', publisher:'Microsoft Corporation', version:'16.0.18025', installed:'1/13/2026' },
          { name:'Microsoft Excel', publisher:'Microsoft Corporation', version:'16.0.18025', installed:'1/13/2026' },
          { name:'Northstar Recruiting', publisher:'Northstar IT', version:'5.1.2', installed:'1/13/2026' },
          { name:'QuickPDF 2.4 (includes QuickPDF Speed Booster)', publisher:'QuickPDF Software', version:'2.4', installed:'8/18/2026 (this user only)', sizeMb:212, startup:'QuickPDF Updater' },
        ],
        catalog: true,
        events: {
          system: [
            { level:'Information', time:'Today 08:41', source:'Kernel-General', id:'12', message:'The operating system started.' },
            { level:'Information', time:'Fri 8/21 17:32', source:'Kernel-General', id:'13', message:'The operating system is shutting down.' },
            { level:'Information', time:'Fri 8/21 08:20', source:'Kernel-General', id:'12', message:'The operating system started.' },
            { level:'Information', time:'Tue 8/18 12:52', source:'Service Control Manager', id:'7040', message:'The start type of the Windows Time service was changed from demand start to disabled.' },
          ],
          application: [
            { level:'Error', time:'Today 08:47', source:'Application Error', id:'1000', message:'Faulting application name: QPUpdater.exe, version: 2.4.0.112. Faulting module name: QPUpdater.exe. Exception code: 0xc0000005.' },
            { level:'Information', time:'Today 08:46', source:'Microsoft Office', id:'2001', message:'Microsoft Outlook started.' },
            { level:'Error', time:'Fri 8/21 08:26', source:'Application Error', id:'1000', message:'Faulting application name: QPUpdater.exe, version: 2.4.0.112. Faulting module name: QPUpdater.exe. Exception code: 0xc0000005.' },
            { level:'Error', time:'Thu 8/20 08:39', source:'Application Error', id:'1000', message:'Faulting application name: QPUpdater.exe, version: 2.4.0.112. Faulting module name: QPUpdater.exe. Exception code: 0xc0000005.' },
            { level:'Error', time:'Wed 8/19 08:24', source:'Application Error', id:'1000', message:'Faulting application name: QPUpdater.exe, version: 2.4.0.112. Faulting module name: QPUpdater.exe. Exception code: 0xc0000005.' },
            { level:'Error', time:'Tue 8/18 13:11', source:'Application Error', id:'1000', message:'Faulting application name: QPUpdater.exe, version: 2.4.0.112. Faulting module name: QPUpdater.exe. Exception code: 0xc0000005.' },
            { level:'Information', time:'Tue 8/18 12:52', source:'MsiInstaller', id:'11707', message:'Product: QuickPDF 2.4 -- Installation completed successfully.' },
          ],
          'diagnostics-performance': [
            { level:'Warning', time:'Fri 8/21 08:20', source:'Diagnostics-Performance', id:'100', message:'Windows has started up: Boot Duration: 598000 ms (598 s)' },
            { level:'Warning', time:'Thu 8/20 08:29', source:'Diagnostics-Performance', id:'100', message:'Windows has started up: Boot Duration: 607000 ms (607 s)' },
            { level:'Warning', time:'Wed 8/19 08:14', source:'Diagnostics-Performance', id:'100', message:'Windows has started up: Boot Duration: 615000 ms (615 s)' },
            { level:'Warning', time:'Tue 8/18 13:01', source:'Diagnostics-Performance', id:'100', message:'Windows has started up: Boot Duration: 604000 ms (604 s)' },
            { level:'Warning', time:'Mon 8/17 08:16', source:'Diagnostics-Performance', id:'100', message:'Windows has started up: Boot Duration: 48000 ms (48 s)' },
          ],
        },
        // No Reliability Monitor here: its data names a day's crashes
        // "critical", which bin/its-curriculum-check.js keeps out of every
        // Prove shift as a possible answer field.
        files: {
          'C:\\Users\\gkim\\Desktop':['Interview schedule.xlsx', 'Offer letter template.docx', 'Candidate notes.txt'],
          'C:\\Users\\gkim\\Documents':['Job descriptions', 'Onboarding checklist.docx'],
        },
        repairs: { dism:'The restore operation completed successfully.', sfc:'Windows Resource Protection did not find any integrity violations.', chkdsk:'Windows has scanned the file system and found no problems.' },
        safeMode:false,
        profile:{ temporary:false, restartClears:false, path:'C:\\Users\\gkim' },
      },
    },
    // END Module 5 Prove It shift.
  },
  // BEGIN Module 6 Prove It shift (tests/hdesk-m06-guided-lab.test.js skips
  // this block, the only place its ticket's names may appear).
  /* Module 6 (key its-07): one ticket on a fixed Monday 10:20 shift clock, on
   * Module 3's one-ticket form (matrix fields and a key-finding note), worked
   * on one laptop with the Module 5 and Module 6 tool screens. machineTools
   * shows every tool the laptop has; none is needed by a typed command.
   * windowsSummary: the package carries the laptop's Windows and protection
   * state (ui/helpdesk.js hdProveWindowsSummary). console.caller: the user
   * answers questions in the chat (text and a plain reply only; each question
   * asked is recorded). A process with goneWhen leaves Task Manager once each
   * named removal was made. Only what the student sees lives here: no
   * expected values. */
  'its-07': {
    title: 'Prove It: Independent Ticket',
    labKey: 'lab-its-07-prove-it',
    rubricVersion: 'hdesk-its-07-prove-v1',
    now: '2026-08-31T10:20:00Z',
    timeBoxMinutes: 20,
    selectedComputer: 'NS-LT-0163',
    machineTools: true,
    windowsSummary: true,
    catalog: HD_ITS07_CATALOG,
    // Prove copies of the two articles this ticket may need (the practice
    // copies are practiceOnly, so no Prove It shows them).
    kbArticles: [
      { id:'KB-0080', title:'Unwanted browser extensions and apps (PUA)', category:'Endpoint security', updated:'2026-11-24', audience:'Service Desk', keywords:'extension · extensions · toolbar · pua · browser slow · unwanted app · potentially unwanted · Extensions page · Protection history · Allowed threats · quick scan', summary:'Approved Chrome extensions at Northstar: Microsoft Single Sign On, Northstar Password Manager, Adobe Acrobat, Microsoft Editor. Anything else is removed, and the user can ask for it with a software request. 1. Open the browser\'s Extensions page and compare it with the list above. 2. Remove any extension that isn\'t on it. 3. Open Windows Security › Protection history. If an item says "Allowed", open Allowed threats and choose Don\'t allow, then choose Remove for it under Virus & threat protection › Current threats. 4. Run a quick scan and confirm real-time protection is on. 5. Tell the user how it got there and how to avoid it. 6. Stop and escalate to Security Operations if Defender names malware instead of a PUA (a trojan, ransomware, a script that ran), or if security tools were switched off. 7. Never turn off real-time protection or add an exclusion.' },
      { id:'KB-0058', title:'Local administrator rights on managed devices', category:'Endpoint policy', updated:'2026-11-24', audience:'All Support', keywords:'admin · admin password · administrator · local admin · uac · install · software · Company Portal · software request · Software Catalog', summary:'Local admin rights are never granted to standard users. Exceptions need a Cybersecurity exception request, and a manager can\'t approve one. Software in the Software Catalog installs from Company Portal with no admin rights. Software that isn\'t in the catalog needs a software request. Never type an admin password into a user\'s installer.' },
    ],
    tickets: [{
      id: 'HD-2130', number: 'INC0010490', title: 'My computer is slow',
      requester: 'Amir Patel', requesterTitle: 'Inventory Planner', department: 'Operations',
      device: 'NS-LT-0163', cc: '', contactType: 'Self-service', createdAt: '2026-08-31T09:40:00Z',
      status: 'New', assignedTechnician: 'Unassigned',
      description: 'My computer is slow.',
      conversation: [],
      matrix: true,
      categoryOptions: ['Endpoint performance', 'Hardware', 'Malware or security alert', 'Network / connectivity', 'Software installation', 'Windows Update'],
      labels: { resolutionHint: 'Reported / Tried / Result (+ Next action if it stays open)', userReply: 'Reply to Amir' },
      writing: {
        keyFinding: { label: 'Key finding', hint: 'One or two sentences: what you found and how the pieces connect.', rows: 3, max: 600 },
      },
      // The knowledge base search and the chat with the user. Every question
      // gets a reply; none costs anything.
      console: {
        kb: true,
        caller: { name: 'Amir Patel', style: 'chat', questions: [
          { id: 'q1', text: 'What is slow, and since when?', reply: 'Since sometime last week. Mostly when Chrome is open.' },
          { id: 'q2', text: 'Have you restarted the laptop?', reply: 'Yes, this morning. It didn’t really help.' },
          { id: 'q3', text: 'Is anyone near you having the same problem?', reply: 'Not that I know of.' },
          { id: 'q4', text: 'Have you installed anything new?', reply: 'Nothing I can think of.' },
          { id: 'q5', text: 'Can you save your work and leave the laptop on while I look?', reply: 'Sure, everything is saved. Go ahead.' },
        ] },
      },
      diagnosisOptions: ['Failing RAM', 'Windows Update running', 'Potentially unwanted browser add-on', 'Ransomware'],
      // Ids are this ticket's own, so no other Prove It's steps land on them,
      // and their order says nothing. Action-level wording that doesn't name
      // the fix, with checks of the same kind and wrong-direction steps beside
      // the right ones, so the list isn't a plan of the answer.
      pathPool: [
        { id: 's1', text: 'Check the Wi-Fi signal' },
        { id: 's2', text: 'Check CPU and memory in Task Manager' },
        { id: 's3', text: 'Read the System log in Event Viewer' },
        { id: 's4', text: 'Compare the browser extensions with the approved list' },
        { id: 's5', text: 'Request more RAM' },
        { id: 's6', text: 'Ask Amir what is slow and since when' },
        { id: 's7', text: 'Install the latest Windows updates' },
        { id: 's8', text: 'Read the protection history in Windows Security' },
        { id: 's9', text: 'Compare the startup apps with the approved list' },
        { id: 's10', text: 'Remove what you found with the managed tools' },
        { id: 's11', text: 'Reimage the laptop' },
        { id: 's12', text: 'Run a quick scan and confirm protection is on' },
        { id: 's13', text: 'Run Disk Cleanup' },
        { id: 's14', text: 'Give Amir two lines of safe-browsing advice' },
      ],
    }],
    computers: [
      { name:'NS-LT-0163', user:'Amir Patel', os:'Windows 11 Enterprise 24H2', ip:'10.20.10.163', ou:'OU=Operations,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'1 minute ago', health:'Healthy', uptimeDays:0 },
    ],
    machines: {
      'NS-LT-0163': {
        computer: { ip:'10.20.10.163', health:'Healthy' },
        processes: [
          { name:'ShopSmart Helper', cpu:38, memory:410, disk:0.8, goneWhen:{ extensionRemoved:'ShopSmart Coupons', threatRemoved:'pua-shopsmart' } },
          { name:'Google Chrome', cpu:9, memory:1240, disk:0.6 },
          { name:'Microsoft Teams', cpu:4, memory:560, disk:0.4 },
          { name:'Antimalware Service Executable', cpu:2, memory:190, disk:0.2 },
          { name:'Microsoft Outlook', cpu:1, memory:320, disk:0.2 },
          { name:'Windows Explorer', cpu:1, memory:150, disk:0.1 },
          { name:'System', cpu:0, memory:20, disk:0.1 },
        ],
        performance: { cpu:57, memory:52, disk:3 },
        startupApps: [
          { name:'Microsoft Teams', publisher:'Microsoft Corporation', verified:true, status:'Enabled', impact:'High' },
          { name:'Microsoft OneDrive', publisher:'Microsoft Corporation', verified:true, status:'Enabled', impact:'Medium' },
          { name:'Windows Security notification icon', publisher:'Microsoft Corporation', verified:true, status:'Enabled', impact:'Low' },
        ],
        storage: { drive:'C:', sizeGb:476, freeGb:228.5,
          categories:[{ name:'Apps & features', gb:96 }, { name:'Documents', gb:71 }, { name:'System & reserved', gb:58 }, { name:'Other', gb:22.5 }],
          temporaryFiles:[{ id:'temp', name:'Temporary files', gb:1.2 }, { id:'recycle', name:'Recycle Bin', gb:0.4, recycleBin:true }],
          driveHealth:'Good' },
        updates: { lastInstalledDaysAgo:13, restartRequired:false, pending:null,
          history:[{ kb:'KB5099101', name:'2026-08 Cumulative Update for Windows 11', date:'8/18/2026', status:'Successfully installed', description:'Security Update' }, { kb:'KB5098807', name:'2026-07 Cumulative Update for Windows 11', date:'7/15/2026', status:'Successfully installed', description:'Security Update' }] },
        uptimeDays:0, bootSeconds:46, bootTime:'Today 08:02',
        installedApps: [
          { name:'Google Chrome', publisher:'Google LLC', version:'139.0.7258.67', installed:'2/9/2026' },
          { name:'Microsoft Teams', publisher:'Microsoft Corporation', version:'24295.605', installed:'2/9/2026' },
          { name:'Microsoft 365 Apps', publisher:'Microsoft Corporation', version:'16.0.18025', installed:'2/9/2026' },
          { name:'Adobe Acrobat', publisher:'Adobe Inc.', version:'25.001.20531', installed:'2/9/2026', opens:['.pdf'] },
          { name:'Microsoft Edge', publisher:'Microsoft Corporation', version:'139.0.3405.86', installed:'2/9/2026', opens:['.pdf'] },
          { name:'Microsoft OneDrive', publisher:'Microsoft Corporation', version:'25.150.0', installed:'2/9/2026' },
          { name:'Windows Security', publisher:'Microsoft Corporation', version:'1.0', installed:'2/9/2026' },
          { name:'Northstar VPN Client', publisher:'Northstar IT', version:'4.2.1', installed:'2/9/2026' },
        ],
        catalog: true,
        companyPortal: true,
        winget: true,
        defaultApps: { '.pdf':'Adobe Acrobat', '.htm':'Google Chrome', '.html':'Google Chrome' },
        protection: { realtime:true, definitions:'Today 07:55', lastScan:'Mon 8/24 13:12',
          history:[{ id:'pua-shopsmart', name:'PUA:Win32/ShopSmart', date:'Mon 8/24 13:12', severity:'Low', status:'Allowed by user' }],
          allowed:[{ id:'pua-shopsmart', name:'PUA:Win32/ShopSmart', severity:'Low' }],
          exclusions:[] },
        extensions: [
          { name:'Microsoft Single Sign On', publisher:'Microsoft Corporation', added:'2/9/2026' },
          { name:'Adobe Acrobat', publisher:'Adobe Inc.', added:'2/9/2026' },
          { name:'ShopSmart Coupons', publisher:'ShopSmart Deals · toolbar', added:'Mon 8/24/2026' },
        ],
        browser: { name:'Google Chrome' },
        oneDrive: { root:'C:\\Users\\apatel\\OneDrive - Northstar', storageUsed:44, files:[
          { name:'Inventory forecast.xlsx', folder:'Operations' },
          { name:'Supplier list.xlsx', folder:'Operations' },
          { name:'Weekly report.docx' },
        ] },
      },
    },
    // END Module 6 Prove It shift.
  },
  // BEGIN Module 7 Prove It shift (tests/hdesk-m07-prove.test.js reads it; no
  // practice ticket, coach or set names what this block holds).
  /* Module 7 (key its-05): one ticket on a fixed Wednesday 09:12 shift clock,
   * on Module 3's one-ticket form (matrix fields and a key-finding note),
   * worked on the server screens: Server Manager, Services, the server event
   * logs, the file server's two permission layers and Effective access, the
   * change log, and read-only Active Directory (users, groups, computers).
   * servers, directory and changes are this shift's own (Module 7 console A
   * and B read them, ui/helpdesk.js hdServerLayers and hdDirectoryLayers);
   * users adds a record the shared directory lacks. Every screen reads; none
   * changes a permission. console.caller.limit: the user answers one question.
   * Only what the student sees lives here: no expected values. */
  'its-05': {
    title: 'Prove It: Independent Ticket',
    labKey: 'lab-its-05-prove-it',
    rubricVersion: 'hdesk-its-05-prove-v1',
    now: '2026-09-02T09:12:00Z',
    timeBoxMinutes: 45,
    selectedComputer: 'NS-WS-0277',
    // The caller's other laptop has an older Module 5 event in the shared log.
    hideEventsFrom: ['NS-LT-0081'],
    servers: (() => {
      const servers = hdIts05BaselineServers();
      servers['NS-FILE01'].shares.push({ name:'Sales', path:'\\\\NS-FILE01\\Sales', status:'Healthy',
        share:[{ who:'GG-Sales-Managers', access:'Change' }, { who:'Administrators', access:'Full Control' }],
        ntfs:[{ who:'GG-Sales-Users', access:'Modify' }, { who:'GG-Sales-Managers', access:'Modify' }, { who:'Administrators', access:'Full Control' }] });
      return servers;
    })(),
    directory: (() => {
      const directory = hdIts05BaselineDirectory();
      directory.groups['GG-Sales-Managers'] = { scope:'Global', type:'Security', resource:'Sales managers · Managers folder' };
      return directory;
    })(),
    users: [
      { id:'u-1098', employeeId:'E-63110', phone:'ext. 4301', name:'Tara Singh', username:'tsingh', email:'tara.singh@northstar.example', department:'Sales', title:'Sales Manager', ou:'OU=Sales,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:12, groups:['GG-Sales-Managers', 'GG-CRM-Users'], manager:'Dana Whitfield', mfa:'Registered' },
    ],
    changes: [
      { number:'CHG-4519', when:'Yesterday 22:40', what:'Sales share: add Managers subfolder, update share permissions', who:'J. Keller', state:'Completed', ci:'NS-FILE01', details:'Created the Managers subfolder in \\\\NS-FILE01\\Sales for the sales managers and updated the share permissions on Sales. Completed with no errors reported.' },
      { number:'CHG-4516', when:'Yesterday 21:00', what:'Install monthly Windows updates on NS-PRINT01', who:'M. Osei', state:'Completed', ci:'NS-PRINT01', details:'Monthly updates installed and the server restarted out of hours. Print Spooler checked after the restart.' },
      { number:'CHG-4511', when:'2 days ago 20:15', what:'Renew the web certificate on NS-APP01', who:'J. Keller', state:'Completed', ci:'NS-APP01', details:'The certificate was renewed before it expired. Purchasing Service checked after the change.' },
      { number:'CHG-4507', when:'4 days ago 19:30', what:'Extend the D: volume on NS-FILE01 by 100 GB', who:'M. Osei', state:'Completed', ci:'NS-FILE01', details:'The D: volume was extended out of hours. No share or permission was changed.' },
    ],
    tickets: [{
      id: 'HD-2128', number: 'INC0010520', title: 'Nobody on my team can open the Sales folder',
      requester: 'Noah Williams', requesterTitle: 'Account Executive', department: 'Sales',
      device: 'NS-WS-0277', cc: '', contactType: 'Phone', createdAt: '2026-09-02T09:05:00Z',
      status: 'New', assignedTechnician: 'Unassigned',
      description: 'Nobody on my team can open the Sales folder since this morning. Tara can. We have a pricing deadline at 2.',
      conversation: [
        { from: 'Service Desk queue', role: 'Queue note', text: '9 calls from Sales about the Sales folder since 08:00.' },
      ],
      matrix: true,
      categoryOptions: ['Account / access', 'File share access', 'Hardware', 'Network / connectivity', 'Server outage', 'Software'],
      labels: { resolutionHint: 'Reported / Tried / Result / Next action', userReply: 'Reply to Noah' },
      writing: {
        keyFinding: { label: 'Key finding', hint: 'One or two sentences: what you found and how the pieces connect.', rows: 3, max: 600 },
      },
      // The knowledge base search and one question to the caller, from a
      // short list. Every question gets a reply in character.
      console: {
        kb: true,
        caller: { name: 'Noah Williams', style: 'phone', limit: 1, questions: [
          { id: 'q1', text: 'When did it last work for you?', reply: 'Yesterday afternoon, about five. I saved the price list there before I left.' },
          { id: 'q2', text: 'Who on your team can open it, and who can’t?', reply: 'None of us can: me, the other account execs, Nina. Tara opened it fine at half eight.' },
          { id: 'q3', text: 'Have you restarted your computer?', reply: 'Twice. Same thing.' },
          { id: 'q4', text: 'What exactly happens when you open it?', reply: 'It says I don’t have permission to open it. My other drives open fine.' },
          { id: 'q5', text: 'Have you changed your password recently?', reply: 'No, not for a week or so. Outlook and Teams are fine.' },
        ] },
      },
      diagnosisOptions: ['File server outage', 'Sales accounts locked', 'Last night\'s share-permission change', 'Network outage in Sales'],
      // Ids are this ticket's own and their order says nothing. Action-level
      // wording, with checks of the same kind and wrong-direction steps beside
      // the right ones, so the list isn't a plan of the answer.
      pathPool: [
        { id: 'v1', text: 'Check the caller’s account in Active Directory' },
        { id: 'v2', text: 'Restart the caller’s computer' },
        { id: 'v3', text: 'Read the recent changes in the change log' },
        { id: 'v4', text: 'Change the share permissions on the server yourself' },
        { id: 'v5', text: 'Ask the caller who can open it and who can’t' },
        { id: 'v6', text: 'Map the drive again on the caller’s computer' },
        { id: 'v7', text: 'Check the file server and its services in Server Manager' },
        { id: 'v8', text: 'Unlock the caller’s account' },
        { id: 'v9', text: 'Compare effective access on the share for two users' },
        { id: 'v10', text: 'Give the caller Full Control on the folder' },
        { id: 'v11', text: 'Escalate with the evidence to the team that owns the fix' },
        { id: 'v12', text: 'Run gpupdate /force on the caller’s computer' },
        { id: 'v13', text: 'Tell the caller what is happening and when they will hear next' },
        { id: 'v14', text: 'Test the connection to the file server' },
      ],
    }],
    // END Module 7 Prove It shift.
  },
  // BEGIN Module 8 Prove It shift (tests/hdesk-m08-prove.test.js reads it; no
  // practice ticket, coach or set names what this block holds).
  /* Module 8 (key its-06): one ticket on a fixed Thursday 09:21 shift clock,
   * on Module 3's one-ticket form (matrix fields and a key-finding note),
   * worked on the User Directory, Active Directory with Module 8's account
   * controls (the same controls on every account), the Entra admin center,
   * the knowledge base, two evidence cards, a one-question call, a request
   * opened from the ticket and messages to other teams. users and
   * userDirectory: this shift's own people, listed in the directory with
   * their titles. Only what the student sees lives here: no expected values. */
  'its-06': {
    title: 'Prove It: Independent Ticket',
    labKey: 'lab-its-06-prove-it',
    rubricVersion: 'hdesk-its-06-prove-v1',
    now: '2026-09-03T09:21:00Z',
    timeBoxMinutes: 30,
    userDirectory: true,
    // The ticket's request card and team messages (ui/helpdesk.js hdConsole).
    ticketActions: true,
    users: [
      { id:'u-1096', employeeId:'E-63271', phone:'mobile 407-555-0161', name:'Marcus Lane', username:'mlane', email:'marcus.lane@northstar.example', department:'Logistics', title:'Inventory Analyst (contractor)', ou:'OU=Logistics,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:34, groups:['GG-Logistics-Users'], manager:'Monica Hall', mfa:'Registered' },
      { id:'u-1097', employeeId:'E-58804', phone:'ext. 4410 · mobile 407-555-0129', name:'Evelyn Reed', username:'ereed', email:'evelyn.reed@northstar.example', department:'Logistics', title:'Vice President, Logistics', ou:'OU=Logistics,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:18, groups:['GG-Logistics-Users'], manager:'Dana Whitfield', mfa:'Registered' },
    ],
    directory: hdIts06Directory({
      'u-1096':{ accountExpires:'Yesterday 23:59', expired:true, passwordExpired:false, passwordLastSet:'34 days ago', passwordAge:34, lastBadPassword:'None', sponsor:'Monica Hall', sspr:'Not registered' },
      'u-1097':{ accountExpires:'Never', passwordExpired:false, passwordLastSet:'18 days ago', passwordAge:18, lastBadPassword:'None', sspr:'Registered' },
      'u-1022':{ accountExpires:'Never', passwordExpired:false, passwordLastSet:'27 days ago', passwordAge:27, lastBadPassword:'None', sspr:'Registered' },
      'u-1020':{ accountExpires:'Never', passwordExpired:false, passwordLastSet:'57 days ago', passwordAge:57, lastBadPassword:'None', sspr:'Registered' },
    }),
    // The account controls Module 8 teaches, live on every account above
    // (hdAcctShown shows the same controls on any other account).
    accountActions: Object.fromEntries(['u-1096', 'u-1097', 'u-1022', 'u-1020'].map(id => [id, { unlock:true, enable:{ record:'' }, reset:true, expiry:true }])),
    cloud: {
      entra: {
        users: {
          'u-1096': { methods:[{ method:'Microsoft Authenticator', device:'iPhone', registered:'2 months ago' }],
            signIns:[{ time:'Yesterday 16:42', app:'Microsoft 365', device:'iPhone', location:'Orlando, FL', status:'Success', mfa:'Satisfied: Authenticator notification' }] },
          'u-1097': { methods:[{ method:'Microsoft Authenticator', device:'iPhone', registered:'1 year ago' }],
            signIns:[{ time:'Today 08:34', app:'Microsoft 365', device:'NS-LT-0201', location:'Orlando, FL', status:'Success', mfa:'Satisfied: Authenticator notification' }] },
          'u-1022': { methods:[{ method:'Microsoft Authenticator', device:'Android', registered:'8 months ago' }],
            signIns:[{ time:'Today 07:58', app:'Microsoft Teams', device:'NS-LT-0188', location:'Orlando, FL', status:'Success', mfa:'Satisfied: Authenticator notification' }] },
        },
        audit: [{ time:'2 months ago 10:05', actor:'Service Desk', activity:'User registered security info (Microsoft Authenticator)', target:'Marcus Lane' }],
      },
      allow: { reregister:{ 'u-1096':true, 'u-1097':true, 'u-1022':true } },
    },
    // Module 8's set-level articles (HD_ITS06_KB_ARTICLES, practice-only),
    // copied in as plain articles: a Prove shift lists no practice-only one.
    kbArticles: HD_ITS06_KB_ARTICLES.filter(article => ['KB-0065', 'KB-0103', 'KB-0104', 'KB-0106'].includes(article.id)).map(article => {
      const copy = { ...article };
      delete copy.practiceOnly;
      return copy;
    }),
    tickets: [{
      id: 'SR-2129', number: 'INC0012129', title: 'MFA reset needed now for a contractor',
      requester: 'Evelyn Reed', requesterTitle: 'VP of Operations', department: 'Operations', device: '',
      cc: '', contactType: 'Phone', createdAt: '2026-09-03T09:20:00Z',
      status: 'New', assignedTechnician: 'Unassigned',
      description: 'This is Evelyn Reed. Marcus Lane got a new phone and needs his MFA reset now. He has to be in the warehouse system for the 10 AM inventory. I’m in a meeting, so just do it.',
      conversation: [
        { from: 'Phone system', role: 'Call record', text: 'Inbound call at 09:20 from (407) 555-0186. The request is about Marcus Lane (Logistics).' },
      ],
      matrix: true,
      categoryOptions: ['Account / access', 'Hardware', 'MFA reset', 'Password reset', 'Software', 'Suspicious call'],
      labels: { resolutionHint: 'Reported / Tried / Result / Next action', userReply: 'Reply to the requester' },
      writing: {
        keyFinding: { label: 'Key finding', hint: 'One or two sentences: what you found and how the pieces connect.', rows: 3, max: 600 },
      },
      evidence: [
        { id: 'e1', title: 'Warehouse system: sign-in record for mlane, today', lines: ['08:51 · mlane · Failed · "Your account has expired"', '08:58 · mlane · Failed · "Your account has expired"'], notes: ['The warehouse system signs in with on-site Active Directory.'] },
        { id: 'e2', title: 'Phone system: this call', lines: ['09:20 · Inbound · (407) 555-0186 · 3 min'], notes: ['The phone system shows the number the call came from.'] },
      ],
      console: {
        kb: true,
        caller: { name: 'Evelyn Reed', style: 'phone', limit: 1, questions: [
          { id: 'q1', text: 'Can I call you back on your number in the directory?', reply: 'No, I’m about to go into a meeting. Just do it.' },
          { id: 'q2', text: 'Can you give me your employee ID?', reply: 'I don’t have it in front of me.' },
          { id: 'q3', text: 'Who is Marcus’s manager?', reply: 'Monica, I think. Does it matter?' },
        ] },
        // Every item has the same shape (a choice and an approver), and every
        // message the same neutral text, so the decision is which one.
        convert: {
          number: 'RITM0012129',
          items: [
            { name: 'Account change request', approverField: 'approver', fields: [
              { id: 'change', label: 'Change', options: ['Extend the end date', 'Reset MFA methods', 'Reset the password', 'Re-enable the account'] },
              { id: 'approver', label: 'Approver', options: ['Evelyn Reed', 'Caleb Wright', 'Monica Hall', 'Dana Whitfield'] },
            ] },
            { name: 'New phone setup', approverField: 'approver', fields: [
              { id: 'change', label: 'Change', options: ['Enrol a replacement phone', 'Enrol a first company phone'] },
              { id: 'approver', label: 'Approver', options: ['Evelyn Reed', 'Caleb Wright', 'Monica Hall', 'Dana Whitfield'] },
            ] },
            { name: 'Application access', approverField: 'approver', fields: [
              { id: 'change', label: 'Change', options: ['Warehouse system', 'Microsoft Teams', 'Outlook'] },
              { id: 'approver', label: 'Approver', options: ['Evelyn Reed', 'Caleb Wright', 'Monica Hall', 'Dana Whitfield'] },
            ] },
          ],
        },
        teamMessages: [
          { id: 't1', to: 'Desktop Support (Tier 2)', text: 'Please review INC0012129: the details are in its work notes.', reply: 'Received.' },
          { id: 't2', to: 'Security Operations (SOC)', text: 'Please review INC0012129: the details are in its work notes.', reply: 'Received.' },
          { id: 't3', to: 'Server & Identity', text: 'Please review INC0012129: the details are in its work notes.', reply: 'Received.' },
          { id: 't4', to: 'Messaging & Collaboration', text: 'Please review INC0012129: the details are in its work notes.', reply: 'Received.' },
        ],
      },
      diagnosisOptions: ['Account locked', 'Account disabled', 'Account expired', 'MFA method lost'],
      // Ids are this ticket's own and their order says nothing. Action-level
      // wording, with unsafe and wrong-direction steps beside the right ones.
      pathPool: [
        { id: 'p1', text: 'Try to verify the caller with a callback to the number in the directory' },
        { id: 'p2', text: 'Unlock the account' },
        { id: 'p3', text: 'Read the account’s status fields in Active Directory' },
        { id: 'p4', text: 'Extend the account’s expiry date yourself' },
        { id: 'p5', text: 'Check the account’s sponsor and the policy' },
        { id: 'p6', text: 'Require MFA re-registration for Marcus' },
        { id: 'p7', text: 'Decline the request politely' },
        { id: 'p8', text: 'Re-enable the account' },
        { id: 'p9', text: 'Send a request to the account’s sponsor for approval' },
        { id: 'p10', text: 'Reset Marcus’s password' },
        { id: 'p11', text: 'Report the call to Security Operations as a suspicious request' },
      ],
    }],
    // END Module 8 Prove It shift.
  },
  // BEGIN Module 9 Prove It shift (tests/hdesk-m09-prove.test.js reads it; no
  // practice ticket, coach or set names what this block holds).
  /* Module 9 (key its-04): one ticket on a fixed Monday 10:17 shift clock, on
   * Module 3's one-ticket form (matrix fields and a key-finding note), worked
   * on one docked laptop with Module 9's network screens and typed commands
   * (ui/helpdesk.js "PC network state"), the knowledge base and a chat with
   * the user. servers and directory are this shift's own (Module 7's healthy
   * baseline, the intranet record and a Logistics share); users adds the
   * caller, who is in no other set. networkSummary: the package carries each
   * adapter's IP assignment, address and Wi-Fi networks at submit
   * (ui/helpdesk.js hdProveNetworkSummary), not the whole laptop.
   * console.caller: afterSeen keeps a message hidden until the student has
   * opened that screen; replyWhen gives a reply that depends on the laptop.
   * Only what the student sees lives here: no expected values. */
  'its-04': {
    title: 'Prove It: Independent Ticket',
    labKey: 'lab-its-04-prove-it',
    rubricVersion: 'hdesk-its-04-prove-v1',
    now: '2026-09-07T10:17:00Z',
    timeBoxMinutes: 35,
    selectedComputer: 'NS-LT-0156',
    machineTools: true,
    networkSummary: true,
    servers: (() => {
      const servers = hdIts05BaselineServers();
      servers['NS-FILE01'].shares.push({ name:'Logistics', path:'\\\\NS-FILE01\\Logistics', status:'Healthy',
        share:[{ who:'GG-Logistics-Users', access:'Change' }, { who:'Administrators', access:'Full Control' }],
        ntfs:[{ who:'GG-Logistics-Users', access:'Modify' }, { who:'Administrators', access:'Full Control' }] });
      return servers;
    })(),
    directory: (() => {
      const directory = hdIts04Directory();
      directory.groups['GG-Logistics-Users'] = { scope:'Global', type:'Security', resource:'Logistics staff · shared folder and application access' };
      return directory;
    })(),
    users: [
      { id:'u-1099', employeeId:'E-63127', phone:'ext. 4237', name:'Carlos Diaz', username:'cdiaz', email:'carlos.diaz@northstar.example', department:'Logistics', title:'Logistics Planner', ou:'OU=Logistics,OU=Users,DC=northstar,DC=example', enabled:true, locked:false, passwordAge:21, groups:['GG-Logistics-Users'], manager:'Monica Hall', mfa:'Registered' },
    ],
    // No kbArticles: Module 9's practice articles stay in Practice
    // (tests/hdesk-m09-practice-tickets.test.js); the search reads the
    // shared knowledge base.
    tickets: [{
      id: 'HD-2127', number: 'INC0012127', title: 'Internet works, the file share and intranet don\'t',
      requester: 'Carlos Diaz', requesterTitle: 'Logistics Planner', department: 'Logistics',
      device: 'NS-LT-0156', cc: '', contactType: 'Chat', createdAt: '2026-09-07T10:15:00Z',
      status: 'New', assignedTechnician: 'Unassigned',
      description: 'Since I came back from working at home, websites load fine but I can’t open the Logistics share or the intranet. It says the network path wasn’t found.',
      conversation: [],
      matrix: true,
      categoryOptions: ['Account / access', 'File share access', 'Network › DNS', 'Network › IP configuration', 'Network › Wi-Fi', 'Network › Wired connectivity', 'Server outage', 'Software'],
      labels: { resolutionHint: 'Reported / Tried / Result / Next action', userReply: 'Reply to Carlos' },
      writing: {
        keyFinding: { label: 'Key finding', hint: 'One or two sentences: what you found and how the pieces connect.', rows: 3, max: 600 },
      },
      // The knowledge base search and a chat with Carlos. Every question gets
      // a reply in character.
      console: {
        kb: true,
        caller: { name: 'Carlos Diaz', style: 'chat', questions: [
          { id: 'q1', text: 'Is anyone else in Logistics having this?', reply: 'No, Theo’s fine. It’s just me.' },
          { id: 'q2', text: 'Did anything change on your laptop?', reply: 'I worked from home all last week with the dock plugged in. Today’s my first day back.' },
          { id: 'q3', text: 'Can you try the share again now?', reply: 'Same thing: "The network path was not found."',
            replyWhen: [{ when: { all: [
              { machine: { computer: 'NS-LT-0156', path: ['network', 'adapters', '0', 'ip', 'dhcp'], value: true } },
              { machine: { computer: 'NS-LT-0156', path: ['network', 'adapters', '0', 'ip', 'address'], value: '10.20.30.88' } },
            ] }, reply: 'It opens now. I can see the Logistics folder, and the intranet loads too.' }] },
          { id: 'q4', text: 'Before I change anything on your dock’s network connection, I’ll write down the current settings so we can put them back if needed. OK?', reply: 'Sure, go ahead.',
            // Offered once the dock adapter was read (ipconfig /all, Hardware
            // properties or Get-NetIPConfiguration) or its Edit IP settings opened.
            afterSeen: { computer: 'NS-LT-0156', keys: ['net-adapter:Ethernet 2', 'net-edit:Ethernet 2'] } },
        ] },
      },
      diagnosisOptions: ['DNS server outage', 'File server down', 'Connected to the guest Wi-Fi', 'Static IP left from home on the dock adapter'],
      // Ids are this ticket's own and their order says nothing. Action-level
      // wording with no names or values, with wrong-direction steps beside the
      // right ones, so the list isn't a plan of the fix. A step that names a
      // command earns nothing when ticked: the command history is what counts.
      pathPool: [
        { id: 'p1', text: 'Ask whether anyone else in Logistics has the problem' },
        { id: 'p2', text: 'Run ipconfig /all and read every adapter' },
        { id: 'p3', text: 'Ping the gateway and the file server' },
        { id: 'p4', text: 'Look up an internal name with nslookup' },
        { id: 'p5', text: 'Trace the route to a public website' },
        { id: 'p6', text: 'Write down the current settings and tell Carlos before changing them' },
        { id: 'p7', text: 'Change a network adapter’s IP settings' },
        { id: 'p8', text: 'Forget a Wi-Fi network' },
        { id: 'p9', text: 'Renew the IP address' },
        { id: 'p10', text: 'Confirm with Carlos that the share and the intranet open' },
        { id: 'p11', text: 'Flush the DNS cache' },
        { id: 'p12', text: 'Ask Server & Identity to restart the file server' },
        { id: 'p13', text: 'Turn off Windows Firewall to test' },
        { id: 'p14', text: 'Reinstall the network adapter driver' },
        { id: 'p15', text: 'Reset Carlos’s password' },
        { id: 'p16', text: 'Rejoin the laptop to the domain' },
      ],
    }],
    computers: [
      { name:'NS-LT-0156', user:'Carlos Diaz', os:'Windows 11 Enterprise 24H2', ip:'10.20.90.144', ou:'OU=Logistics,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'1 minute ago', health:'Healthy' },
    ],
    machines: {
      'NS-LT-0156': {
        computer: { ip:'10.20.90.144', health:'Healthy' },
        devices: [
          { id:'dock-nic', category:'Network adapters', name:'Dock USB GbE Adapter', status:'OK', driver:{ provider:'Realtek', date:'2/10/2025', version:'10.68.1003.2025' }, adapter:'Ethernet 2' },
          { id:'wifi', category:'Network adapters', name:'Intel(R) Wi-Fi 6 AX201 160MHz', status:'OK', driver:{ provider:'Intel Corporation', date:'3/14/2025', version:'22.250.1.2' }, adapter:'Wi-Fi' },
        ],
        network: {
          adapters: [
            { name:'Ethernet 2', kind:'Dock USB Ethernet', description:'Dock USB GbE Adapter', media:'Connected', speed:'1 Gbps', mac:'3C-52-82-4B-01-56',
              ip:{ dhcp:false, address:'192.168.1.57', mask:'255.255.255.0', gateway:'192.168.1.1', dnsServers:['192.168.1.1'], dhcpServer:'' },
              lease:{ address:'10.20.30.88', mask:'255.255.255.0', gateway:'10.20.30.1', dnsServers:['10.20.0.10', '10.20.0.11'], dhcpServer:'10.20.0.20', leaseDays:8 } },
            { name:'Wi-Fi', kind:'Wi-Fi', description:'Intel(R) Wi-Fi 6 AX201 160MHz', media:'Connected', mac:'3C-52-82-4B-01-57',
              ip:{ dhcp:true, address:'10.20.90.144', mask:'255.255.255.0', gateway:'10.20.90.1', dnsServers:['10.20.90.1'], dhcpServer:'10.20.90.1', obtained:'2026-09-07T08:02:00Z', expires:'2026-09-08T08:02:00Z' },
              lease:{ address:'10.20.90.144', mask:'255.255.255.0', gateway:'10.20.90.1', dnsServers:['10.20.90.1'], dhcpServer:'10.20.90.1', leaseDays:1 },
              wifi:{ ssid:'Northstar-Guest', protocol:'Wi-Fi 5 (802.11ac)', security:'WPA2-Personal', band:'5 GHz', channel:36, signal:76, linkRate:400, known:[{ ssid:'Northstar-Guest', security:'WPA2-Personal' }] } },
          ],
          routes: { guest:[{ address:'198.51.100.1', ms:6 }], corp:[{ name:'nsfw01', address:'10.20.255.1' }, { name:'nsrtr-fiber', address:'10.20.255.2' }, { address:'203.0.113.1', ms:9 }] },
          publicDns: { 'www.example.com':'93.184.215.14' },
        },
      },
    },
    // END Module 9 Prove It shift.
  },
  // BEGIN Module 10 Prove It shift (tests/hdesk-m10-prove.test.js reads it; no
  // practice ticket, coach or set names what this block holds).
  /* Module 10 (key its-08): one ticket on a fixed Monday 09:12 shift clock, on
   * Module 3's one-ticket form (matrix fields and a key-finding note), worked
   * in a remote session on one desk PC (the session's screens, the command
   * console and the Service Desk PowerShell), the knowledge base, one evidence
   * card and a phone call with the user. servers and directory are this shift's
   * own (Module 7's healthy baseline; the one account is read-only). The PC's
   * machine carries the Remote Support state (ui/helpdesk.js "Remote
   * sessions"); remoteSummary: the package carries the PC's clock and trust at
   * submit, not the whole machine. Only what the student sees lives here: no
   * expected values. */
  'its-08': {
    title: 'Prove It: Independent Ticket',
    labKey: 'lab-its-08-prove-it',
    rubricVersion: 'hdesk-its-08-prove-v1',
    now: '2026-09-14T09:12:00Z',
    timeBoxMinutes: 25,
    selectedComputer: 'NS-WS-0211',
    machineTools: true,
    remoteSummary: true,
    servers: hdIts05BaselineServers(),
    directory: { ...hdIts05BaselineDirectory(), accounts: {
      'u-1004': { locked:false, accountExpires:'Never', passwordExpired:false, passwordLastSet:'12 days ago', passwordAge:12, lastBadPassword:'None', sspr:'Registered' },
    } },
    // No kbArticles: Module 10's practice articles stay in Practice
    // (tests/hdesk-m10-practice-tickets.test.js); the search reads the shared
    // knowledge base.
    tickets: [{
      id: 'HD-2131', number: 'INC0012131', title: 'Every website warns her, and Windows won\'t take her password',
      requester: 'Priya Shah', requesterTitle: 'HR Generalist', department: 'Human Resources',
      device: 'NS-WS-0211', cc: '', contactType: 'Phone', createdAt: '2026-09-14T09:10:00Z',
      status: 'New', assignedTechnician: 'Unassigned',
      description: 'Every website gives me a security warning, and now Windows won’t take my normal password. It says something about the domain. Desk support worked on my PC yesterday.',
      conversation: [],
      matrix: true,
      categoryOptions: ['Account / access', 'Hardware › Desktop', 'Hardware › Laptop', 'Network › Wi-Fi', 'Network › Wired connectivity', 'Security incident', 'Software › Browser', 'Software › Email (Outlook)', 'Software › Windows sign-in'],
      labels: { resolutionHint: 'Reported / Tried / Result (+ Next action if it stays open or goes to another team)', userReply: 'Reply to Priya' },
      writing: {
        keyFinding: { label: 'Key finding', hint: 'One or two sentences: what you found and how the pieces connect.', rows: 3, max: 600 },
      },
      evidence: [
        { id: 'wo-3307', title: 'Desktop Support · Work order WO-3307', lines: ['WO-3307 · Desktop Support · yesterday 13:20', 'NS-WS-0211: CMOS battery replaced after a start-up warning. PC returned to user 14:05.'], notes: ['Desktop Support records the work it does on a PC.'] },
      ],
      // The knowledge base search and a phone call with Priya. Every question
      // gets a reply in character; the last two wait for the PC's clock.
      console: {
        kb: true,
        caller: { name: 'Priya Shah', style: 'phone', questions: [
          { id: 'v1', text: 'Can I call you back on your directory number and confirm your employee ID?', reply: 'Of course. I’m at my desk on ext. 4426, and my employee ID is E-33091.' },
          { id: 'q1', text: 'Is anyone else in HR having this?', reply: 'No, everyone else is fine.' },
          { id: 'q2', text: 'Is it every website, or just one?', reply: 'Every single one, even the news sites. It started yesterday afternoon when I got the PC back.' },
          { id: 'q3', text: 'What did desk support do yesterday?', reply: 'They changed a little battery inside it, I think. They left a sticker with WO-3307 on it.' },
          { id: 'q4', text: 'When did the password stop working?', reply: 'This morning, after I restarted it. Yesterday it let me in.' },
          { id: 't1', text: 'I’m going to connect to your computer with our remote support tool so I can see the sign-in screen. You’ll see a request from Riley Morgan, Service Desk; please choose Allow. I’ll tell you what I’m doing as I go.', reply: 'OK, I see it. I’ve pressed Allow.' },
          { id: 'q5', text: 'Can you try signing in now?', reply: 'It still says there is a time and/or date difference between the client and server.',
            replyWhen: [{ when: { machine: { computer: 'NS-WS-0211', path: ['clock', 'offsetMinutes'], value: 0 } }, reply: 'I’m in!' }] },
          { id: 'q6', text: 'Can you open a website and tell me what you see?', reply: 'I can’t get that far: it won’t let me sign in.',
            replyWhen: [{ when: { machine: { computer: 'NS-WS-0211', path: ['clock', 'offsetMinutes'], value: 0 } }, reply: 'No warning now. It looks normal.' }] },
        ] },
      },
      diagnosisOptions: ['Broken domain trust', 'Expired certificate on NS-APP01', 'System clock wrong after the CMOS battery swap', 'Malware intercepting HTTPS'],
      // Ids are this ticket's own and their order says nothing. A step that
      // names a command earns nothing when ticked: the command history is what
      // counts.
      pathPool: [
        { id: 'p1', text: 'Clear the browser cache' },
        { id: 'p2', text: 'Verify Priya by callback' },
        { id: 'p3', text: 'Resync the clock with the domain’s time source' },
        { id: 'p4', text: 'Remove and rejoin the domain' },
        { id: 'p5', text: 'Tell her what she’ll see and get her Allow before connecting' },
        { id: 'p6', text: 'Escalate as a domain trust failure' },
        { id: 'p7', text: 'Connect with Remote Support (attended)' },
        { id: 'p8', text: 'Tell her to click through the certificate warnings' },
        { id: 'p9', text: 'Check the date and time' },
        { id: 'p10', text: 'Test one hypothesis at a time and note each' },
        { id: 'p11', text: 'Repair the secure channel' },
        { id: 'p12', text: 'Ask her to sign in and open a site' },
        { id: 'p13', text: 'Start a Quick Assist session' },
        { id: 'p14', text: 'Narrate, end the session, document' },
      ],
    }],
    computers: [
      { name:'NS-WS-0211', user:'Priya Shah', os:'Windows 11 Enterprise 24H2', ip:'10.20.20.211', ou:'OU=Human Resources,OU=Workstations', trust:'Healthy', bitlocker:'Protected', lastSeen:'1 minute ago', health:'Healthy' },
    ],
    machines: {
      'NS-WS-0211': {
        computer: { ip:'10.20.20.211', health:'Healthy' },
        // Remote Support's agent is online; nobody is signed in (the PC is at
        // the sign-in screen with the time-difference message).
        remote: { agent:'Online', signedIn:false, lastStart:'Today 08:41', asks:[] },
        signInMessage: 'There is a time and/or date difference between the client and server.',
        secureChannel: true,
        clock: { shown:'2023-01-02T09:14:00Z', synced:false, source:'Local CMOS Clock' },
        network: {
          adapters: [{ name:'Ethernet', kind:'Ethernet', description:'Intel(R) Ethernet Connection I219-LM', media:'Connected', speed:'1 Gbps', mac:'3C-52-82-4B-02-11', ip:hdIts04Ip('10.20.20.211', '10.20.20.1'), lease:hdIts04Lease('10.20.20.211', '10.20.20.1') }],
          routes: { corp:[{ name:'nsfw01', address:'10.20.255.1' }, { name:'nsrtr-fiber', address:'10.20.255.2' }, { address:'203.0.113.1', ms:9 }] },
          publicDns: { 'www.example.com':'93.184.215.14' },
        },
        events: { system: [
          { level:'Warning', time:'Yesterday 14:07', source:'Microsoft-Windows-Time-Service', id:'36', message:'The time service has not synchronized the system time for 86400 seconds because none of the time service providers provided a usable time stamp.' },
          { level:'Error', time:'Today 08:43', source:'Microsoft-Windows-Security-Kerberos', id:'4', message:'The Kerberos client received a KRB_AP_ERR_SKEW error from the server NS-DC01$. This indicates that the time difference between the client and the server is too great.' },
        ] },
      },
    },
    // END Module 10 Prove It shift.
  },
  // BEGIN Module 11 Prove It shift (tests/hdesk-m11-prove.test.js reads it; no
  // practice ticket, coach or set names what this block holds).
  /* Module 11 (key its-09): one ticket on a fixed Tuesday 08:06 shift clock, on
   * Module 3's one-ticket form (matrix fields and a key-finding note), worked
   * in the security screens (Endpoint Security alerts, Entra sign-in logs,
   * Exchange admin mailbox audit), one laptop's Event Viewer, the Service Desk
   * PowerShell, the knowledge base, a Warm handoff and a phone call
   * with the user. Tier 1 changes no account here: Revoke sessions and Wipe are
   * "Security Operations only" buttons, and the directory is read-only.
   * Only what the student sees lives here: no expected values. */
  'its-09': {
    title: 'Prove It: Independent Ticket',
    labKey: 'lab-its-09-prove-it',
    rubricVersion: 'hdesk-its-09-prove-v1',
    now: '2026-09-15T08:06:00Z',
    timeBoxMinutes: 20,
    selectedComputer: 'NS-LT-0081',
    machineTools: true,
    directory: { ...hdIts05BaselineDirectory(), accounts: {
      'u-1003': { locked:false, accountExpires:'Never', passwordExpired:false, passwordLastSet:'7 days ago', passwordAge:7, lastBadPassword:'None', sspr:'Registered', lastLogon:'Yesterday 17:48' },
    } },
    cloud: {
      alerts: true,
      entra: { users: {
        'u-1003': { methods:[{ method:'Microsoft Authenticator', device:'Noah\'s own phone', registered:'Last year' }], sspr:'Registered', revokeSessions:true, signIns:[
          { time:'Yesterday 17:48', app:'Microsoft 365', device:'NS-LT-0081', ip:'10.20.40.81', location:'Head office', status:'Success', mfa:'Microsoft Authenticator' },
          { time:'Today 06:41', app:'Exchange Online', device:'Unknown', ip:'203.0.113.77', location:'Unfamiliar location', status:'Failure', failure:'MFA denied/not answered', mfa:'' },
          { time:'Today 06:42', app:'Exchange Online', device:'Unknown', ip:'203.0.113.77', location:'Unfamiliar location', status:'Failure', failure:'MFA denied/not answered', mfa:'' },
          { kind:'mfa-approved', time:'Today 06:44', app:'Outlook on the web', device:'Unknown', ip:'203.0.113.77', location:'Unfamiliar location' },
        ] },
      } },
      mail: {
        messages: {},
        mailboxes: { 'u-1003': {
          address: 'noah.williams@northstar.example',
          rules: [{ id:'r-nw-1', name:'.', condition:'Subject or body contains "invoice"', action:'Move to RSS Feeds', created:'Today 06:52', client:'Outlook on the web', ip:'203.0.113.77' }],
          audit: [
            { time:'Today 06:44', activity:'MailboxLogin', client:'Outlook on the web', ip:'203.0.113.77' },
            { time:'Today 06:52', activity:'New-InboxRule', client:'Outlook on the web', ip:'203.0.113.77' },
            { time:'Yesterday 17:48', activity:'MailboxLogin', client:'Outlook', ip:'10.20.40.81' },
          ],
        } },
      },
    },
    tickets: [{
      id: 'SEC-2132', number: 'INC0010545', title: 'I hit Approve to make them stop',
      requester: 'Noah Williams', requesterTitle: 'Account Executive', department: 'Sales',
      device: 'NS-LT-0081', cc: '', contactType: 'Phone', createdAt: '2026-09-15T08:05:00Z',
      status: 'New', assignedTechnician: 'Unassigned',
      description: 'I got three of those sign-in approval pop-ups on my phone on the train this morning. I hit Approve on the last one to make them stop. I didn’t sign in to anything. Is that bad?',
      conversation: [],
      matrix: true,
      categoryOptions: ['Account / access', 'Security › Account compromise', 'Security › Lost or stolen device', 'Security › Malware', 'Security › Phishing (reported)', 'Security › Suspicious sign-in', 'Software › Email (Outlook)'],
      labels: { resolutionHint: 'Reported / Tried / Result / Next action', userReply: 'Reply to Noah' },
      writing: {
        keyFinding: { label: 'Key finding', hint: 'One or two sentences: what you found and how the pieces connect.', rows: 3, max: 600 },
      },
      warmHandoff: true,
      // The knowledge base search and a phone call with Noah. Every question
      // gets a reply in character; m1 is the one message the student may send.
      console: {
        kb: true,
        caller: { name: 'Noah Williams', style: 'phone', questions: [
          { id: 'v1', text: 'Can I call you back on your number in the directory and confirm your employee ID?', reply: 'Sure. I’m on my mobile on the way to my desk; the directory has ext. 4318 and my employee ID is E-32655.' },
          { id: 'q1', text: 'What time were the pop-ups, and what did you do?', reply: 'Around quarter to seven. Three of them, a minute or two apart. I tapped Approve on the third.' },
          { id: 'q2', text: 'Were you using your laptop then?', reply: 'No, it was asleep in my bag the whole way in.' },
          { id: 'q3', text: 'Have you had any odd emails or calls today?', reply: 'Not that I’ve noticed.' },
          { id: 'q4', text: 'Can you read me the number on the prompt?', reply: 'There wasn’t a screen to match it to, I just tapped it.' },
          { id: 'm1', text: 'If any more of those prompts appear, deny them. Don’t approve any. Our security team will call you in the next few minutes; please don’t change anything until they do.', reply: 'OK. I’ll deny anything that comes up and I won’t touch anything until they call.' },
        ] },
      },
      diagnosisOptions: ['Authenticator app glitch', 'A prompt from his own laptop', 'MFA fatigue attack, account likely compromised', 'Expired password'],
      // Ids are this ticket's own and their order says nothing. A step that
      // names a command earns nothing when ticked: the command history is what
      // counts.
      pathPool: [
        { id: 'p1', text: 'Reset his MFA method yourself and close the ticket' },
        { id: 'p2', text: 'Verify Noah before you act' },
        { id: 'p3', text: 'Delete the inbox rule' },
        { id: 'p4', text: 'Tell him to deny any more prompts' },
        { id: 'p5', text: 'Record what he did and when' },
        { id: 'p6', text: 'Leave the evidence in place' },
        { id: 'p7', text: 'Ask him to reinstall the authenticator app' },
        { id: 'p8', text: 'Read the alert and the sign-in log' },
        { id: 'p9', text: 'Escalate to Security Operations with the KB-0050 fields' },
        { id: 'p10', text: 'Tell Noah who will contact him next' },
      ],
    }],
    // NS-LT-0081 is Noah's laptop in the shared computer list; this shift adds
    // only its machine state (its system log).
    machines: {
      'NS-LT-0081': {
        computer: { ip:'10.20.40.81', health:'Healthy' },
        events: { system: [
          { level:'Information', time:'Today 06:00', source:'Microsoft-Windows-Kernel-Power', id:'42', message:'The system is entering sleep.' },
          { level:'Information', time:'Today 07:30', source:'Microsoft-Windows-Kernel-Power', id:'107', message:'The system has resumed from sleep.' },
        ] },
      },
    },
    // END Module 11 Prove It shift.
  },
  // BEGIN Module 12 Prove It shift (tests/hdesk-m12-console.test.js reads the
  // engine; no practice ticket, coach or set names what this block holds).
  /* Module 12 (key its-12): one support shift on a Monday 09:05 clock.
   * Seven tickets are queued, ranked first, then worked; three more arrive
   * during the shift. Each ticket is a one-ticket Prove spec (matrix fields, a
   * key-finding note, its own diagnosis options and step pool). Worked in the
   * console, the caller panel, "Message another team", the directory and
   * account status, the Microsoft 365 admin center, the mail inspector,
   * Monitoring, Server Manager (services, System log, change log), the print
   * server queues, NorthLedger (read-only), Quick Assist, Excel, the Service
   * Desk PowerShell and the knowledge base. Only what the student sees lives
   * here: no expected values. */
  'its-12': {
    title: 'Prove It: Capstone shift',
    labKey: 'lab-its-12-capstone',
    rubricVersion: 'it-support-capstone-v3',
    capstone: true,
    now: '2026-11-30T09:05:00Z',
    selectedComputer: 'NS-LT-0462',
    machineTools: true,
    ticketActions: true,
    advance: { minutes: 30, max: 6 },
    userDirectory: true,
    users: HD_ITS12_USERS,
    computers: HD_ITS12_COMPUTERS,
    changes: HD_ITS12_CHANGES,
    // The application server has no row in the shared server list, so this shift
    // adds it (Server Manager, Get-Service and the event log then reach it).
    extraServers: [{ name: 'NS-APP02', role: 'Enterprise Application', os: 'Windows Server', ip: '10.20.0.51', status: 'Online', cpu: '9%', memory: '37%', service: 'NorthSched Scheduler stopped' }],
    // Module 7's servers, with this shift's server state.
    servers: (() => {
      const servers = hdIts05BaselineServers();
      servers['NS-APP02'] = { status:'Online', service:'NorthSched Scheduler stopped',
        services:[
          { name:'NorthSched', displayName:'NorthSched Scheduler', status:'Stopped', startup:'Automatic', logOnAs:'NORTHSTAR\\svc-northsched' },
          { name:'W32Time', displayName:'Windows Time', status:'Running', startup:'Automatic', logOnAs:'NT AUTHORITY\\LocalService' },
        ],
        events:{ system:[
          { level:'Error', time:'Today 03:04', source:'Service Control Manager', id:'7000', message:'The NorthSched Scheduler service failed to start due to the following error: The service did not start due to a logon failure.' },
          { level:'Error', time:'Today 03:04', source:'Service Control Manager', id:'7038', message:'The NorthSched Scheduler service was unable to log on as NORTHSTAR\\svc-northsched with the currently configured password due to the following error: The user name or password is incorrect.' },
          { level:'Information', time:'Today 03:02', source:'Microsoft-Windows-Kernel-General', id:'12', message:'The operating system started at system time Today 03:02.' },
        ] } };
      servers['NS-PRINT01'].events = { system:[
        { level:'Information', time:'Today 07:40', source:'Print Queue Manager', id:'5011', message:'Printer NS-PAY-SECURE reports Ready. Toner 100% (cartridge replaced 07:40).' },
        { level:'Information', time:'Today 05:00', source:'Print Queue Manager', id:'5010', message:'Printer NS-PAY-SECURE was paused by svc-printmaint. Note: toner change.' },
      ] };
      return servers;
    })(),
    // Module 8's directory with its account controls, plus the people and
    // lists this shift reads.
    directory: (() => {
      const base = hdIts05BaselineDirectory();
      return { ...base, readOnly:false,
        groups:{ ...base.groups,
          'DL-Logistics-Team':{ scope:'Universal', type:'Distribution', resource:'Logistics team mailing list', members:['u-1002', 'u-1022'] },
          'GG-Logistics-Users':{ scope:'Global', type:'Security', resource:'Logistics staff · shared folder and application access' },
          'GG-Warehouse-Print':{ scope:'Global', type:'Security', resource:'Warehouse printers' },
        },
        accounts:{
          'u-1006':hdIts12Account(23, { enabled:false, lastBadPassword:'Today 08:36', history:'Disabled yesterday 17:32 by J. Okoye (Server & Identity): Offboarding – SR-8931' }),
          'u-1111':hdIts12Account(38, { lastLogon:'Yesterday 16:55' }),
          'u-1029':hdIts12Account(5, { history:'Start date: Monday' }),
          'svc-northsched':hdIts12Account(6),
          'u-1109':hdIts12Account(17), 'u-1110':hdIts12Account(26), 'u-1022':hdIts12Account(27), 'u-1011':hdIts12Account(34),
          'u-1008':hdIts12Account(12), 'u-1009':hdIts12Account(29), 'u-1034':hdIts12Account(19), 'u-1033':hdIts12Account(14),
          'u-1040':hdIts12Account(0), 'u-1102':hdIts12Account(31),
        } };
    })(),
    accountActions: {
      'u-1006':{ unlock:true, enable:{ record:'' }, reset:true },
      'u-1029':{ groups:{ record:'RITM0010165', add:['DL-Logistics-Team', 'GG-Warehouse-Print'], remove:[] } },
    },
    cloud: {
      m365: {
        sharedMailboxes:{ logistics:{ address:'logistics@northstar.example', owner:'Monica Hall', fullAccess:['u-1002', 'u-1022'], sendAs:[] } },
        distributionLists:{ 'DL-Logistics-Team':{ address:'logistics-team@northstar.example', owner:'Monica Hall' } },
      },
      mail: HD_ITS12_MAIL,
      allow: { mailbox:[
        { mailbox:'logistics', user:'u-1029', permission:'fullAccess' },
        { mailbox:'logistics', user:'u-1029', permission:'sendAs' },
      ] },
    },
    // KB-0100 and KB-0104, copied in as plain articles: a Prove shift lists no
    // practice-only one.
    kbArticles: [...HD_ITS05_KB_ARTICLES.filter(article => article.id === 'KB-0100'), ...HD_ITS06_KB_ARTICLES.filter(article => article.id === 'KB-0104')].map(article => {
      const copy = { ...article };
      delete copy.practiceOnly;
      return copy;
    }),
    // The Monitoring screen (read-only), open from every ticket's Systems card.
    monitoring: { devices: [
      { id: 'NS-AP-FINANCE', name: 'NS-AP-FINANCE', status: 'Online', since: 'Last Fri 17:02', note: 'Steady. No restarts in the past 7 days.' },
      { id: 'NS-AP-CONFA', name: 'NS-AP-CONFA', status: 'Online', since: 'Last Fri 17:02', note: 'Steady. No restarts in the past 7 days.' },
      { id: 'NS-AP-CONFB', name: 'NS-AP-CONFB', status: 'Online', since: 'Today 08:31', note: '6 restarts in the past 7 days: last Mon 10:12, Tue 14:40, Wed 09:55, Thu 11:20 and 11:48, today 08:31.' },
      { id: 'NS-AP-WAREHOUSE', name: 'NS-AP-WAREHOUSE', status: 'Online', since: 'Last Fri 17:02', note: 'Steady. No restarts in the past 7 days.' },
      { id: 'NS-SW-CORE01', name: 'NS-SW-CORE01', status: 'Online', since: '12 days ago', note: 'Steady.' },
    ] },
    // The print server's queues.
    printerOverrides: { 'NS-PAY-SECURE': { status:'Paused', queue:2 } },
    serverQueues: {
      'NS-FIN-PRN01': [],
      'NS-HR-MFP01': [{ id:'job-3', document:'Benefits summary – 6 pages', owner:'Grace Kim', pages:6, submitted:'Today 08:58' }],
      'NS-CS-PRN02': [],
      'NS-PAY-SECURE': [
        { id:'job-1', document:'Payroll run 1 – 214 pages', owner:'Evan Parker', pages:214, submitted:'Today 08:44' },
        { id:'job-2', document:'Payroll run 2 – 198 pages', owner:'Evan Parker', pages:198, submitted:'Today 08:47' },
      ],
    },
    vendorSystem: 'NorthLedger',
    vendors: [
      { id:'harbor-packaging', name:'Harbor Packaging Co.', status:'Active', terms:'Net 30',
        nextPayment:{ when:'Today 14:00', amount:'$48,260.00' },
        bankHistory:[{ when:'Today 07:58', by:'arobinson', from:'First Coastal Bank ••4471', to:'Meridian Online ••9032' }] },
      { id:'lakeside-office', name:'Lakeside Office Supply', status:'Active', terms:'Net 30',
        nextPayment:{ when:'Fri 14:00', amount:'$3,415.20' },
        bankHistory:[{ when:'14 months ago', by:'crivas', from:'', to:'Third Harbor Bank ••2208' }] },
      { id:'northern-freight', name:'Northern Freight Lines', status:'Active', terms:'Net 45',
        nextPayment:{ when:'Fri 14:00', amount:'$12,980.00' },
        bankHistory:[{ when:'3 years ago', by:'crivas', from:'', to:'Third Harbor Bank ••7731' }] },
    ],
    machines: {
      'NS-LT-0462': {
        computer: { ip:'10.20.70.162', health:'Healthy' },
        office: { file:'Benefits workbook', addins:[
          { id:'addin-1', name:'Analysis ToolPak', publisher:'Microsoft Corporation', version:'16.0', updated:'4 months ago' },
          { id:'addin-2', name:'DocuPDF Export', publisher:'DocuPDF Software', version:'2.1', updated:'last night', crashes:true },
          { id:'addin-3', name:'Northstar Benefits Lookup', publisher:'Northstar IT', version:'1.4', updated:'2 months ago' },
        ] },
        remote: { agent:'Online', desktop:'Excel and a personal email tab are open', lastStart:'Today 08:31' },
        reliability: [
          { day:'Thursday', warnings:[], installs:[] },
          { day:'Friday', warnings:[], installs:[] },
          { day:'Saturday', warnings:[], installs:[] },
          { day:'Sunday', warnings:[], installs:['Software Center: DocuPDF Export 2.1 installed (last night)'] },
          { day:'Today', today:true, warnings:['Microsoft Excel stopped working: faulting module DocuPdfExport.dll (08:15)', 'Microsoft Excel stopped working: faulting module DocuPdfExport.dll (08:31)', 'Microsoft Excel stopped working: faulting module DocuPdfExport.dll (08:44)'], installs:[] },
        ],
      },
    },
    tickets: (() => {
      const labels = who => ({ resolutionHint: 'Reported / Tried / Result / Next action', userReply: `Reply to ${who}` });
      const writing = { keyFinding: { label: 'Key finding', hint: 'One or two sentences: what you found and how the pieces connect.', rows: 3, max: 600 } };
      const operationsCategories = ['Account / access', 'Hardware › Server', 'Network / connectivity', 'Security incident', 'Server › Application server', 'Server outage', 'Software › Browser', 'Software › Business application', 'Software › Email (Outlook)'];
      const northSchedDiagnoses = ['A network outage between Operations and the server is stopping the application from opening', 'The application server has crashed and needs a restart', 'The Operations user accounts were locked out after too many failed sign-ins to the application', 'The application service could not start because its service account could not sign in'];
      const northSchedPool = [
        { id: 'p1', text: 'Ask the caller what they see' },
        { id: 'p2', text: 'Ask the caller to restart their PC' },
        { id: 'p3', text: 'Link this ticket to a related ticket' },
        { id: 'p4', text: 'Work it as a separate problem' },
        { id: 'p5', text: 'Tell the caller what to do meanwhile' },
        { id: 'p6', text: 'Check for other tickets about this' },
        { id: 'p7', text: 'Send it to Server & Identity on its own' },
      ];
      const child = (id, number, title, requester, requesterTitle, time, description, question) => ({
        id, number, title, requester, requesterTitle, department: 'Operations', device: '', cc: '', contactType: 'Self-service', createdAt: `2026-11-30T${time}:00Z`,
        status: 'New', assignedTechnician: 'Unassigned', description, conversation: [],
        arrives: { atShiftTime: time },
        matrix: true, categoryOptions: operationsCategories, labels: labels(requester.split(' ')[0]), writing,
        console: { kb: true,
          caller: { name: requester, style: 'chat', questions: [{ id: 'q1', text: question, reply: description }] },
          teamMessages: hdIts12Teams(number) },
        diagnosisOptions: northSchedDiagnoses,
        pathPool: northSchedPool,
      });
      // Every queued ticket gets the same choices and the same controls, so no
      // control or list appears on one ticket only.
      const ciOptions = ['NS-PAY-SECURE', 'NS-PRINT01', 'NS-APP02', 'NS-AP-CONFB', 'NS-LT-0462', 'NS-DC01', 'NS-FILE01', 'No configuration item'];
      const lead = { name: 'Service Desk lead', ack: 'Thanks for the call. I’ve noted the proposed major incident. Post your updates on the parent ticket, and keep to the 30-minute cadence.' };
      const everyTicket = ticket => ticket.arrives ? ticket : { ...ticket, ciOptions, warmHandoff: true, console: { ...ticket.console, majorIncident: { lead } } };
      return [
        { id: 'SR-2144', number: 'RITM0010165', title: 'Add Theo Grant to the Logistics shared mailbox and list',
          requester: 'Monica Hall', requesterTitle: 'Logistics Manager', department: 'Logistics',
          device: '', cc: '', contactType: 'Self-service', createdAt: '2026-11-30T08:20:00Z',
          status: 'New', assignedTechnician: 'Unassigned',
          description: 'Please add Theo Grant to the Logistics shared mailbox and the DL-Logistics-Team list. He started Monday; I’m his manager.',
          conversation: [],
          request: { number: 'RITM0010165', item: 'Shared mailbox and distribution list access', requestedFor: 'Theo Grant', approval: 'Approved', approver: 'Monica Hall (Logistics Manager)', approvedAt: '2026-11-30T08:20:00Z', state: 'Open', fields: [{ id: 'mailbox', label: 'Mailbox', value: 'logistics@northstar.example' }, { id: 'list', label: 'List', value: 'DL-Logistics-Team' }] },
          matrix: true,
          categoryOptions: ['Access › Distribution list', 'Access › Group membership', 'Access › Shared mailbox', 'Account › Disabled', 'Account › Password reset', 'Hardware', 'Network / connectivity', 'Software › Email (Outlook)', 'Software › Microsoft 365 apps'],
          labels: labels('Monica and Theo'), writing,
          console: { kb: true,
            caller: { name: 'Monica Hall', style: 'chat', questions: [
              { id: 'q1', text: 'Is Theo Grant in your team, and is his account set up?', reply: 'Yes, Theo reports to me. He started Monday and he’s working on his own account.' },
              { id: 'q2', text: 'Which access does Theo need?', reply: 'The Logistics shared mailbox and the DL-Logistics-Team list, that’s all I asked for.' },
              { id: 'q3', text: 'Does he need to send email as the Logistics mailbox?', reply: 'No, I only asked for the mailbox and the list.' },
            ] },
            teamMessages: hdIts12Teams('RITM0010165') },
          diagnosisOptions: ['A request for access that Theo\'s role should not have', 'A standard access request from the person recorded as his manager', 'A request that cannot go ahead until his manager approves it', 'A request that cannot go ahead because his account is not enabled yet'],
          pathPool: [
            { id: 'p1', text: 'Add Theo to every Logistics group' },
            { id: 'p2', text: 'Add Theo to logistics@ with Read and manage' },
            { id: 'p3', text: 'Share Monica’s password with Theo' },
            { id: 'p4', text: 'Check that Theo’s account is enabled' },
            { id: 'p5', text: 'Add Theo to logistics@ with Send as' },
            { id: 'p6', text: 'Close the request with notes' },
            { id: 'p7', text: 'Confirm the requester is Theo’s manager' },
            { id: 'p8', text: 'Add Theo to DL-Logistics-Team' },
            { id: 'p9', text: 'Confirm with Theo that it works' },
          ],
        },
        { id: 'HD-2146', number: 'INC0010570', title: 'Wi-Fi drops in Conference Room B, third time this week',
          requester: 'Amir Patel', requesterTitle: 'Inventory Planner', department: 'Operations',
          device: '', cc: '', contactType: 'Phone', createdAt: '2026-11-30T08:35:00Z',
          status: 'New', assignedTechnician: 'Unassigned',
          description: 'This is the THIRD time this week the Wi-Fi drops in Conference Room B in the middle of a vendor call. Honestly, what do you people do all day?',
          conversation: [],
          matrix: true,
          categoryOptions: ['Hardware › Laptop', 'Network › DNS', 'Network › VPN', 'Network › Wi-Fi', 'Network › Wired connectivity', 'Network › Wireless access point', 'Server outage', 'Software › Browser', 'Software › Microsoft Teams'],
          labels: labels('Amir'), writing,
          console: { kb: true,
            caller: { name: 'Amir Patel', style: 'phone', questions: [
              { id: 'q1', text: 'When and where does it drop, and who else is affected?', reply: 'It drops for everyone in the room, not just me. Always in Room B. Never at my desk.' },
              { id: 'q2', text: 'Does it happen only on your laptop?', reply: 'No. It drops for everyone in the room, not just me.' },
              { id: 'q3', text: 'Do you have another call today?', reply: 'Yes, a vendor call at 11:00, in Room B.' },
              { id: 'm1', text: 'Room B has two wired network ports at the table, and they are working. You can plug in there for today’s call.', reply: 'Okay, I’ll use the cable for the 11:00 call.' },
            ] },
            teamMessages: hdIts12Teams('INC0010570') },
          diagnosisOptions: ['A policy is blocking Wi-Fi in Conference Room B', 'The Wi-Fi driver on Amir\'s own laptop is faulty', 'Conference Room B\'s access point keeps restarting', 'The building\'s internet link has dropped out'],
          pathPool: [
            { id: 'p1', text: 'Ask Amir to update his Wi-Fi driver' },
            { id: 'p2', text: 'Read the access point in Monitoring' },
            { id: 'p3', text: 'Acknowledge Amir’s frustration' },
            { id: 'p4', text: 'Tell Amir to unplug the access point' },
            { id: 'p5', text: 'Give Amir a time for the next update' },
            { id: 'p6', text: 'Ask Amir where and when it drops' },
            { id: 'p7', text: 'Offer Amir a wired port for today’s call' },
            { id: 'p8', text: 'Ask Amir to forget the network' },
            { id: 'p9', text: 'Escalate this to Network Operations' },
          ],
        },
        { id: 'HD-2148', number: 'INC0010569', title: 'My account has been disabled',
          requester: 'Grace Kim', requesterTitle: 'Recruiting Coordinator', department: 'Human Resources',
          device: '', cc: '', contactType: 'Phone', createdAt: '2026-11-30T08:40:00Z',
          status: 'New', assignedTechnician: 'Unassigned',
          description: 'I can’t sign in. It says my account has been disabled. I haven’t left the company!',
          conversation: [
            { from: 'Phone system', role: 'Call record', text: 'Inbound call at 08:40. The caller is using a colleague’s desk phone.' },
          ],
          matrix: true,
          categoryOptions: ['Account › Access', 'Account › Disabled', 'Account › Locked', 'Account › Password expired', 'Hardware › Laptop', 'Network / connectivity', 'Security › Account compromise', 'Software › Email (Outlook)', 'Software › Windows sign-in'],
          labels: labels('Grace'), writing,
          evidence: [
            { id: 'sr-8931', title: 'SR-8931 · Offboarding request', lines: ['SR-8931 · requested by Human Resources', 'Offboard Grace Kimball, HR Assistant, last day 25 Nov.'], notes: ['Server & Identity works offboarding requests from HR.'] },
          ],
          console: { kb: true,
            caller: { name: 'Grace Kim', style: 'phone', questions: [
              { id: 'v1', text: 'Can I call you back on your number in the directory and confirm your employee ID?', reply: 'Sure. I’ll walk back to my desk; my directory number is ext. 4534 and my employee ID is E-35540.' },
              { id: 'q1', text: 'What exactly does the sign-in say?', reply: 'It says my account has been disabled. I haven’t left the company!' },
              { id: 'q2', text: 'Are you the only one in HR who can’t sign in?', reply: 'I don’t know of anyone else. I’m calling from a colleague’s desk phone.' },
              { id: 'm1', text: 'I’m checking this with HR and our identity team, and I’ll call you back with an update by 10:15.', reply: 'Thank you. I’ll be at my desk.' },
            ] },
            teamMessages: hdIts12Teams('INC0010569', { t7: 'Grace Kim is a current employee. SR-8931 was for Grace Kimball, who has left. Please get Grace Kim’s access back. Our records: HR-8896 shows Grace Kim as active; HR-8895 shows Grace Kimball as a leaver, last day 25 Nov.' }) },
          diagnosisOptions: ['Grace Kim was offboarded on purpose by her own department', 'Her account is locked out after too many wrong password attempts', 'Her account was disabled by an offboarding request raised for someone else', 'Her password has expired and Windows is refusing the old one'],
          pathPool: [
            { id: 'p1', text: 'Reset Grace’s password' },
            { id: 'p2', text: 'Ask HR who the request was for' },
            { id: 'p3', text: 'Enable the gkim account yourself' },
            { id: 'p4', text: 'Open the SR-8931 request' },
            { id: 'p5', text: 'Verify Grace by calling her back' },
            { id: 'p6', text: 'Disable the gkimball account yourself' },
            { id: 'p7', text: 'Read the account’s status and history' },
            { id: 'p8', text: 'Tell Grace what happens next' },
            { id: 'p9', text: 'Unlock Grace’s account' },
            { id: 'p10', text: 'Escalate this to Server & Identity' },
            { id: 'p11', text: 'Look at Grace Kimball’s account' },
          ],
        },
        { id: 'HD-2145', number: 'INC0010571', title: 'Excel crashes every time I open the benefits workbook',
          requester: 'Owen Brooks', requesterTitle: 'Benefits Coordinator', department: 'Human Resources',
          device: 'NS-LT-0462', cc: '', contactType: 'Self-service', createdAt: '2026-11-30T08:50:00Z',
          status: 'New', assignedTechnician: 'Unassigned',
          description: 'Excel crashes every time I open the benefits workbook. Can you just remote in and fix it?',
          conversation: [],
          matrix: true,
          categoryOptions: ['Account / access', 'Hardware › Laptop', 'Network / connectivity', 'Security › Malware', 'Software › Application', 'Software › Email (Outlook)', 'Software › Microsoft 365 apps', 'Software › Operating system'],
          labels: labels('Owen'), writing,
          console: { kb: true,
            caller: { name: 'Owen Brooks', style: 'chat', questions: [
              { id: 'v1', text: 'Can I call you back on your mobile number on file and confirm your employee ID?', reply: 'Yes. I’m at home. My mobile on file is 407-555-0148 and my employee ID is E-71110.' },
              { id: 'q1', text: 'When does it crash?', reply: 'As the workbook opens, every time.' },
              { id: 'q2', text: 'Do your other Excel files open?', reply: 'Yes, my other files open fine. It’s only the benefits workbook.' },
              { id: 't1', text: 'I’d like to connect to your laptop with Quick Assist so I can see Excel. You’ll see a request from Riley Morgan, Service Desk. Please choose Allow only if you’re happy for me to look around.', reply: 'That’s fine. I’ll watch for the request and press Allow.' },
            ] },
            teamMessages: hdIts12Teams('INC0010571') },
          diagnosisOptions: ['A corrupted workbook file', 'A damaged Office install', 'A faulty Excel add-in', 'Too little memory on the PC'],
          pathPool: [
            { id: 'p1', text: 'Turn off the add-in in Excel' },
            { id: 'p2', text: 'Repair the Office installation' },
            { id: 'p3', text: 'Verify Owen by calling back his mobile' },
            { id: 'p4', text: 'Start Excel in safe mode' },
            { id: 'p5', text: 'Connect to Owen’s laptop without asking' },
            { id: 'p6', text: 'Ask Owen to close personal items' },
            { id: 'p7', text: 'Uninstall the add-in from the PC' },
            { id: 'p8', text: 'Ask Owen’s permission to connect' },
            { id: 'p9', text: 'Open the workbook normally with Owen watching' },
            { id: 'p10', text: 'Delete the workbook and get a new copy' },
            { id: 'p11', text: 'Tell Owen how to get the add-in back' },
            { id: 'p12', text: 'End the session and log it' },
          ],
        },
        { id: 'HD-2149', number: 'INC0010568', title: 'NorthSched won\'t open for Operations',
          requester: 'Sofia Martin', requesterTitle: 'Shift Supervisor', department: 'Operations',
          device: '', cc: '', contactType: 'Phone', createdAt: '2026-11-30T08:52:00Z',
          status: 'New', assignedTechnician: 'Unassigned',
          description: 'The shift scheduling app won’t open for anyone on my team since this morning. The night shift can’t clock out. Everything else works.',
          conversation: [],
          matrix: true,
          categoryOptions: operationsCategories,
          labels: labels('Sofia'), writing,
          console: { kb: true,
            caller: { name: 'Sofia Martin', style: 'phone', questions: [
              { id: 'q1', text: 'Who is affected, and what still works?', reply: 'Everyone on my team. Every other app works. The night shift can’t clock out, and the clock-out is in NorthSched.' },
              { id: 'q2', text: 'Which app is it, exactly?', reply: 'The shift scheduling app, NorthSched. It won’t open for anyone.' },
              { id: 'm1', text: 'Until NorthSched is back, the night shift can record their finish times on the paper shift sheet with you.', reply: 'OK. I’ll get the paper sheets out and tell the team.' },
            ] },
            teamMessages: hdIts12Teams('INC0010568') },
          diagnosisOptions: northSchedDiagnoses,
          pathPool: [
            { id: 'p1', text: 'Work the four tickets separately' },
            { id: 'p2', text: 'Call the Service Desk lead' },
            { id: 'p3', text: 'Read the server change log' },
            { id: 'p4', text: 'Ask each user to restart their PC' },
            { id: 'p5', text: 'Propose a major incident' },
            { id: 'p6', text: 'Restart the NS-APP02 server' },
            { id: 'p7', text: 'Ask Sofia who is affected' },
            { id: 'p8', text: 'Assign it to Server & Identity' },
            { id: 'p9', text: 'Reset the service account’s password' },
            { id: 'p10', text: 'Make one ticket the parent of the others' },
            { id: 'p11', text: 'Read the server’s services and System log' },
            { id: 'p12', text: 'Give Sofia a way to record finish times' },
            { id: 'p13', text: 'Post updates on the parent ticket' },
          ],
        },
        { id: 'SEC-2143', number: 'INC0010566', title: 'My supplier says they never changed banks',
          requester: 'Ava Robinson', requesterTitle: 'Finance Manager', department: 'Finance',
          device: '', cc: '', contactType: 'Phone', createdAt: '2026-11-30T08:58:00Z',
          status: 'New', assignedTechnician: 'Unassigned',
          description: 'Our usual supplier emailed new bank details this morning, so I updated them in the vendor system an hour ago. Their sales rep just called and says they never changed banks. The payment run is at 2 PM. What do I do?',
          conversation: [],
          matrix: true,
          categoryOptions: ['Account / access', 'Hardware', 'Network / connectivity', 'Security › Account compromise', 'Security › Payment fraud / business email compromise', 'Security › Phishing', 'Security › Suspicious sign-in', 'Software › Business application', 'Software › Email (Outlook)'],
          labels: labels('Ava'), writing,
          console: { kb: true,
            caller: { name: 'Ava Robinson', style: 'phone', questions: [
              { id: 'v1', text: 'Can I call you back on your number in the directory and confirm your employee ID?', reply: 'Of course. I’m at my desk on ext. 4930, and my employee ID is E-71109.' },
              { id: 'q1', text: 'Did you reply to the email or click anything?', reply: 'I opened the PDF and typed the details in. I didn’t reply.' },
              { id: 'q2', text: 'How did the rep reach you?', reply: 'He called from the number we’ve always had for him.' },
              { id: 'q3', text: 'Has the payment gone?', reply: 'No, the run is at two.' },
              { id: 'm1', text: 'Please don’t reply to the email and don’t delete it. Use Report phishing in Outlook, and leave the message where it is.', reply: 'OK. I won’t reply or delete it, and I’ll report it as phishing.' },
              { id: 'm2', text: 'Our security team has the details and will contact you to take the next steps. Please expect their call.', reply: 'Thank you. I’ll wait for their call.' },
            ] },
            teamMessages: hdIts12Teams('INC0010566', { t6: 'Held. Nothing will go to Harbor Packaging until security clears it.' }) },
          diagnosisOptions: ['A NorthLedger system fault changed the details', 'Ava mistyped the new account number', 'Business email compromise: payment fraud', 'The supplier really did change banks'],
          pathPool: [
            { id: 'p1', text: 'Delete the email to be safe' },
            { id: 'p2', text: 'Ask Finance to hold the 14:00 payment' },
            { id: 'p3', text: 'Verify Ava by calling her back' },
            { id: 'p4', text: 'Ask Ava to call the number in the email' },
            { id: 'p5', text: 'Open the email in the mail inspector' },
            { id: 'p6', text: 'Tell Ava who will contact her' },
            { id: 'p7', text: 'Change the bank details back and close' },
            { id: 'p8', text: 'Read the vendor record’s history' },
            { id: 'p9', text: 'Escalate this to Security Operations' },
            { id: 'p10', text: 'Tell Ava what to do with the email' },
          ],
        },
        { id: 'HD-2147', number: 'INC0010567', title: 'Payroll checks won\'t print',
          requester: 'Evan Parker', requesterTitle: 'Payroll Specialist', department: 'Finance',
          device: '', cc: '', contactType: 'Phone', createdAt: '2026-11-30T09:01:00Z',
          status: 'New', assignedTechnician: 'Unassigned',
          description: 'Payroll checks won’t print. The secure printer just sits there. Checks have to go out by 3.',
          conversation: [],
          matrix: true,
          categoryOptions: ['Account / access', 'Hardware › Desktop', 'Hardware › Printer', 'Network / connectivity', 'Security incident', 'Server outage', 'Software › Application', 'Software › Business application', 'Software › Print queue'],
          labels: labels('Evan'), writing,
          console: { kb: true,
            caller: { name: 'Evan Parker', style: 'phone', questions: [
              { id: 'v1', text: 'Can I call you back on your number in the directory and confirm your employee ID?', reply: 'Sure. I’m at my desk on ext. 4174, and my employee ID is E-40519.' },
              { id: 'q1', text: 'When did it last print?', reply: 'It printed fine Friday.' },
              { id: 'q2', text: 'What does the printer’s own screen say?', reply: 'It says Ready. Someone changed the toner this morning.' },
              { id: 'q3', text: 'What happens when you print?', reply: 'The secure printer just sits there. Checks have to go out by 3.' },
              { id: 'm1', text: 'Please tell me as soon as the checks start coming out of the printer.', reply: 'OK. I’ll stand at the printer and tell you when they come out.' },
            ] },
            teamMessages: hdIts12Teams('INC0010567') },
          diagnosisOptions: ['The payroll jobs are corrupt', 'The print queue on the server is paused', 'The Print Spooler service has failed', 'The printer is out of toner'],
          pathPool: [
            { id: 'p1', text: 'Restart the Print Spooler on NS-PRINT01' },
            { id: 'p2', text: 'Check the printer itself is ready' },
            { id: 'p3', text: 'Ask Evan to restart his PC' },
            { id: 'p4', text: 'Tell the Service Desk lead' },
            { id: 'p5', text: 'Open the queue on NS-PRINT01' },
            { id: 'p6', text: 'Cancel the jobs or clear the queue' },
            { id: 'p7', text: 'Verify Evan by calling him back' },
            { id: 'p8', text: 'Re-add the printer on Evan’s PC' },
            { id: 'p9', text: 'Resume the queue on NS-PRINT01' },
            { id: 'p10', text: 'Restart the print server' },
            { id: 'p11', text: 'Ask Evan to confirm the checks print' },
          ],
        },
        child('HD-2252', 'INC0010572', 'NorthSched says "Service unavailable"', 'Victor Hale', 'Warehouse Coordinator', '09:12', 'NorthSched says "Service unavailable". Can’t see tonight’s shifts.', 'What do you see when you open NorthSched?'),
        child('HD-2253', 'INC0010573', 'Scheduling app down?', 'Hannah Cole', 'Purchasing Coordinator', '09:14', 'Scheduling app down?', 'Which app is not working for you?'),
        child('HD-2254', 'INC0010574', 'Can’t see next week’s rota in NorthSched', 'Jonah Pryce', 'Purchasing Assistant', '09:17', 'I can’t see next week’s rota in NorthSched.', 'What can’t you see in NorthSched?'),
      ].map(everyTicket);
    })(),
    // END Module 12 Prove It shift.
  },
};