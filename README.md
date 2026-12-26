# PLC Quest
`npm install`, then `npm run dev`. Deploy: import the repository in Vercel (Vite preset).

- `src/pages`: one file per screen
- `src/components`: shared UI
- `src/data`: modules and lessons
- `src/lib`: PLC engine and progress storage

Accounts are not connected yet; `src/lib/progress.ts` is the place to add cloud sync.

PLC Quest Curriculum
Draft · 26 December 2026
21 modules, 168 lessons and 21 labs, from first rung to commissioning. Each lesson follows Learn, Watch, Build, Test, Review.
Learning tracks
Track	Modules
Technician	1–5, 11, 13, 16–18
Programmer	3–4, 6–10, 12, 14–16
Mastery	All 21, ending in the capstone
A placement test lets experienced learners skip modules. A module is passed by completing its lab, scored on correctness, safety and method.
Stage 1: Core
Module 1: Electrical and control fundamentals
1.  Electrical safety and isolation
2.  Voltage, current and power in control circuits
3.  Relays, contactors and overloads
4.  Switches and discrete sensors
5.  PNP, NPN, sourcing and sinking
6.  Reading electrical drawings
7.  Number systems and logic
8.  Hardwired motor control
Lab: wire a direct-on-line starter.
Module 2: PLC hardware and I/O
1.  PLC architecture
2.  The scan cycle
3.  Power supplies and grounding
4.  Digital I/O modules
5.  Addressing and tags
6.  Remote and distributed I/O
7.  Forcing and online monitoring
8.  Panel layout, noise and wiring practice
Lab: configure a rack and verify every point.
Module 3: Ladder fundamentals
1.  Contacts and coils
2.  Series and parallel logic
3.  Seal-in circuits
4.  Set and reset
5.  Edge detection
6.  Interlocks and permissives
7.  Fail-safe stop wiring and logic
8.  Scan order and double coils
Lab: reversing motor with interlocks.
Module 4: Timers, counters and data
1.  On-delay, off-delay and pulse timers
2.  Retentive timing
3.  Up and down counters
4.  Data types
5.  Move and compare
6.  Integer and real mathematics
7.  Arrays and structures
8.  Shift registers and FIFO
Lab: count, track and reject parts on a conveyor.
Module 5: Troubleshooting
1.  A structured diagnostic method
2.  PLC status indicators and diagnostic buffer
3.  Input faults
4.  Output faults
5.  Intermittent faults
6.  Cross-reference and trend tools
7.  Safe forcing and online edits
8.  Root cause and fault reporting
Lab: restore a failed line from a work order.
Stage 2: Programming
Module 6: Function Block Diagram and IEC 61131-3
1.  The IEC 61131-3 model
2.  Program organisation units
3.  FBD logic
4.  FBD timers and counters
5.  Function blocks and instances
6.  Tasks and priorities
7.  Choosing a language
8.  Siemens, Allen-Bradley and CODESYS differences
Lab: convert a ladder program to FBD.
Module 7: Structured Text
1.  Syntax and assignments
2.  IF and CASE
3.  Loops and scan-time limits
4.  Timers in text
5.  Arrays and records
6.  String handling
7.  Type conversion and error checks
8.  Debugging
Lab: recipe handler.
Module 8: Sequences and state machines
1.  Thinking in states
2.  State diagrams
3.  CASE-based sequencers
4.  SFC steps and transitions
5.  Parallel and alternative branches
6.  Step timeouts
7.  Hold, abort and restart
8.  Power-loss recovery
Lab: automatic filling station.
Module 9: Program architecture
1.  Modular design
2.  Reusable device blocks
3.  User-defined types
4.  Auto, manual and maintenance modes
5.  Alarm handling
6.  First-out fault capture
7.  PackML states
8.  Naming and documentation
Lab: build a tested motor and valve library.
Module 10: Software engineering practice
1.  Requirements and functional specifications
2.  I/O lists and cause-and-effect charts
3.  Simulation and test cases
4.  Version control and backups
5.  Code review
6.  Management of change
7.  Scan-time optimisation
8.  Maintaining legacy code
Lab: review and refactor a poorly written program.
Stage 3: Process and motion
Module 11: Analog signals and instrumentation
1.  4–20 mA and 0–10 V signals
2.  Scaling
3.  Temperature measurement
4.  Pressure and level measurement
5.  Flow measurement
6.  Filtering and deadband
7.  Wire-break and range faults
8.  Calibration and loop checks
Lab: commission a tank level transmitter.
Module 12: Process control and PID
1.  Open and closed loops
2.  Process behaviour and dead time
3.  Proportional action
4.  Integral and derivative action
5.  Tuning methods
6.  Windup and bumpless transfer
7.  Cascade, ratio and feedforward
8.  Split-range and valve problems
Lab: stabilise a disturbed temperature loop.
Module 13: Motors, drives and fluid power
1.  Motor types and nameplates
2.  Star-delta and soft starters
3.  VFD principles
4.  Drive parameters and ramps
5.  Drive fault codes
6.  Braking and regeneration
7.  Pneumatic circuits
8.  Hydraulic circuits
Lab: run a pump on a VFD with pressure control.
Module 14: Motion control and robotics
1.  Servos and steppers
2.  Encoders and high-speed counting
3.  Homing
4.  Absolute and relative moves
5.  PLCopen motion blocks
6.  Gearing and camming
7.  Robot handshaking
8.  Machine vision integration
Lab: pick-and-place cell.
Module 15: Batch and advanced sequencing
1.  Batch and continuous processes
2.  ISA-88 models
3.  Equipment and control modules
4.  Phases and operations
5.  Recipes
6.  Resource arbitration
7.  Cleaning-in-place
8.  Batch records
Lab: multi-product mixing plant.
Stage 4: Systems and mastery
Module 16: Industrial networks
1.  Ethernet and IP basics
2.  Serial communication and Modbus RTU
3.  Modbus TCP
4.  PROFIBUS and PROFINET
5.  EtherNet/IP
6.  IO-Link and AS-Interface
7.  OPC UA and MQTT
8.  Network diagnostics
Lab: find faults on a mixed network.
Module 17: HMI and SCADA
1.  Operator-focused screen design
2.  Tags and communication
3.  Controls and permissions
4.  Alarm management
5.  Trends and historians
6.  Recipes and reports
7.  SCADA architecture
8.  DCS concepts
Lab: design the HMI for an earlier plant.
Module 18: Machine and functional safety
1.  Risk assessment
2.  E-stops and guard circuits
3.  Safety relays
4.  Redundancy and diagnostics
5.  Performance Level and SIL concepts
6.  Safety PLC programming
7.  Reset and muting
8.  Validation and proof testing
Lab: safeguard a robot cell. This builds awareness and does not certify safety competence.
Module 19: Industrial cybersecurity
1.  Threats to control systems
2.  IEC 62443 concepts
3.  Zones and conduits
4.  Accounts and passwords
5.  Secure remote access
6.  Patching and hardening
7.  Backup and recovery
8.  Incident response
Lab: harden a plant network.
Module 20: Industrial data and IIoT
1.  The automation pyramid
2.  Data collection
3.  SQL basics
4.  MES integration
5.  OEE and downtime
6.  Energy monitoring
7.  Edge and cloud
8.  Condition monitoring
Lab: build a downtime dashboard.
Module 21: Commissioning and capstone
1.  System selection and sizing
2.  Project planning
3.  Factory acceptance testing
4.  Installation checks
5.  I/O checkout
6.  Cold and hot commissioning
7.  Site acceptance testing
8.  Handover and support
Capstone: specify, program, test and commission a complete plant, then diagnose injected faults. An engineer reviews it.
Release order
1.  Modules 1–5
2.  Modules 6–10
3.  Modules 11–15
4.  Modules 16–21
Simulated practice does not replace supervised work on real equipment.