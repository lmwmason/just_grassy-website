export type Section = { title: string; body: string[] };
export const gesSections: Section[] = [
  {title: "Overview", body: [
    "Can a ground-effect model that predicts accurately offline also improve a flying controller? GES studies that question with a physics-based multirotor simulator, irregular terrain, onboard-observable sensors, and learned feedforward compensation.",
    "I developed the simulator and firmware, trained and evaluated the models, conducted the analyses, and wrote the manuscript. The linked Research Square manuscript is a preprint."
  ]},
  {title: "Problem definition", body: [
    "Ground effect augments rotor thrust near a surface. Over uneven terrain, changing clearance, slope, and curvature make a flat-ground approximation incomplete. The study asks how well onboard measurements can estimate that changing effect, and whether the estimate helps control altitude.",
    "An informal pilot observation used a DJI Air 3 and a Photron SA-X2 camera at 1000 fps. It motivated the research; a single uncontrolled trial per condition, pixel-coordinate tracking, and different rangefinder conditions prevent treating it as quantitative validation. The photographs below are Figure 1 from the manuscript."
  ]},
  {title: "Research motivation", body: [
    "A deployable estimator should use signals available to the flight controller: rangefinder altitude, three-axis gyroscope rate, four-rotor RPM and current, and normalized commanded thrust. No reconstructed terrain map is supplied to the learned controller.",
    "The central distinction is between prediction quality and system behavior. GES evaluates both, rather than treating a good regression score as evidence of better flight control."
  ]},
  {title: "System architecture", body: [
    "The simulator combines rigid-body dynamics, per-rotor motor models, seeded procedural terrain, a PID flight controller, and selectable feedforward modes. Figure 5 shows the actual architecture from the manuscript.",
    "The implemented ground-truth model starts with Cheeseman–Bennett and adds heuristic slope and curvature corrections. The curvature multiplier is clamped to 0.5–1.8; the final GE factor is separately clamped to 0.85–1.6 in aero_ground_effect.c. These bounds describe the simulator, not experimentally validated aerodynamics.",
    "The deployed MLP has 13 inputs, hidden layers of 64 and 32 units, and one output. Its weights are exported as a static-array C header. Because thrust is quadratic in throttle-proportional rotor speed, compensation scales throttle by the inverse square root of the estimated ground-effect factor."
  ]},
  {title: "Methodology", body: [
    "The offline task predicts the ground-effect factor 100 ms ahead. A deterministic seed-wise split allocates 240 terrain seeds to training, 30 to validation, and 30 to testing, with no seed shared between groups.",
    "The model comparison includes Transformer, LSTM, Random Forest, Gradient Boosting, MLP, Decision Tree, Linear Regression, and the analytical baseline. Sequence models use 32-sample windows, while the classical models and deployed MLP use pointwise inputs. Model selection and early stopping use validation seeds. Figure 6 reports the held-out-seed comparison; it is distinct from the paper’s earlier block-wise evaluation."
  ]},
  {title: "Experimental setup", body: [
    "Offline testing uses 30 held-out seeds. Closed-loop control is evaluated separately: an initial eight-seed comparison is followed by 30 new terrain seeds disjoint from every offline split.",
    "The eight-seed comparison measures no feedforward, analytical feedforward, and hybrid MLP feedforward. The independent 30-seed evaluation also includes raw ML, an asymmetric overprediction clamp, and an oracle supplied with the simulator’s true ground-effect factor. The oracle is a diagnostic and is unavailable in physical deployment."
  ]},
  {title: "Results", body: [
    "Offline, Random Forest reports the highest R² in Table 1 (0.998679), while Transformer reports the lowest RMSE (0.000883). The analytical baseline reports R² 0.851025 and RMSE 0.010424. These are prediction metrics for the seed-wise offline experiment.",
    "In the eight-seed closed-loop comparison, analytical feedforward has a lower mean AGL tracking RMS than the hybrid MLP: 0.06322 m versus 0.06438 m. Figure 16 and the table below preserve the reported mean and standard deviation across those eight seeds.",
    "The independent 30-seed comparison, shown in Figure 17, has different numerical results. Analytical, oracle, and the asymmetric-clamp hybrid group around 0.060–0.061 m; the ordinary hybrid ML mode is around 0.061–0.062 m. Even the perfect-information oracle does not outperform the analytical baseline."
  ]},
  {title: "Discussion", body: [
    "Better offline estimation does not establish better closed-loop control. The oracle comparison helps separate predictor accuracy from the effects of actuator mapping and controller structure.",
    "The paper’s corrected analysis finds that overprediction reduces safety-relevant clearance margins. Its pulse-response and pole analysis describe a stable, underdamped response, rather than a self-reinforcing divergent loop. An asymmetric clamp reduces the remaining gap without establishing an advantage over the analytical controller."
  ]},
  {title: "Limitations", body: [
    "The results are simulation-based. The heuristic terrain corrections are not fitted to external CFD or flight-test data, so predicting the simulator well does not validate real-world aerodynamic accuracy.",
    "Training-data and closed-loop cruise parameters differ after a simulator bug fix. Feedforward acts on collective thrust and cannot structurally correct asymmetric per-rotor attitude disturbances. The pilot photography is qualitative motivation, not validation of the simulation metrics."
  ]},
  {title: "References and resources", body: [
    "Text, figures, evaluation conditions, and tables on this page follow the public Research Square v1 manuscript, DOI 10.21203/rs.3.rs-10822671/v1, especially Sections 3, 4.1, 4.4, and 6. Figures are reproduced from that manuscript, by Muwon Lee, under CC BY 4.0.",
    "The public GES repository provides the C physics engine, firmware/ge_ff.c, exported MLP weights, training scripts, tests, and experiment manifests. The seed-wise suite separates training/validation/test seeds 1–300 from clamp-validation seeds 301–330 and final closed-loop seeds 331–360. Its archived offline_metrics.csv and summary_by_mode.csv support the results on this page; superseded outputs are kept separately in pre-results."
  ]},
];
export const engineeringNotes: Record<
  string,
  {
    problem: string;
    requirements: string;
    architecture: string;
    implementation: string;
    challenge: string;
    testing: string;
    result: string;
    lesson: string;
  }
> = {
  "extreme-environment-drone-firmware": {
    "problem": "Extreme-environment drone experiments require firmware that connects embedded sensing, system behavior, and the experimental setup.",
    "requirements": "Develop STM32-based drone firmware for the research platform and integrate it with the experimental aircraft.",
    "architecture": "The firmware interfaces with the drone\u2019s embedded sensors and outputs. The contribution is the firmware and its experiment integration.",
    "implementation": "Individual development of drone firmware for extreme-environment research experiments. The associated research project contains the embedded implementation and experiment materials.",
    "challenge": "Coordinating embedded interfaces and experiment-specific behavior while keeping the firmware testable and understandable.",
    "testing": "The author-provided photograph documents an experimental drone with this firmware installed. Quantitative environmental qualification and private research logs are not reproduced here.",
    "result": "Drone firmware developed and installed on the experimental platform, as confirmed by the author. The project is in progress.",
    "lesson": "Firmware integration and experiment design must be evaluated together, with operating conditions and validation scope stated explicitly."
},

  cbgpu: {
    problem:
      "GPU access, server deployment, and everyday school services often live in separate workflows.",
    requirements:
      "Combine GPU rental and server deployment with timetables, study-room applications, meal menus, boards, study groups, and voting.",
    architecture:
      "The platform groups compute infrastructure and school-life tools in one experience. The diagram is a functional map, not a claim about its backend deployment.",
    implementation:
      "A completed team project. The public portfolio describes the platform’s functions; it does not assign sole authorship or specify an individual contribution.",
    challenge:
      "Connecting technical infrastructure with ordinary school workflows requires clear organization for different kinds of tasks.",
    testing:
      "A live project link is provided. Benchmarks, uptime reports, and user counts are not available in the source material.",
    result:
      "The project is recorded as completed, with a public demo resource.",
    lesson:
      "Shared infrastructure becomes more approachable when it fits into the workflows people already use.",
  },
  delibot: {
    problem:
      "Indoor last-mile delivery becomes a systems problem when a robot must operate across floors.",
    requirements:
      "Embedded control, IMU and encoder-based localization, and elevator integration for multi-floor delivery.",
    architecture:
      "The published stack combines STM32 firmware using LL/HAL and a Raspberry Pi, with a BNO080 IMU and encoders for localization.",
    implementation:
      "My documented contribution is STM32 firmware within a team project. The work is in progress, and the team’s GitHub organization is linked below.",
    challenge:
      "Coordinating embedded sensing and motion with building-level delivery infrastructure is central to the project scope.",
    testing:
      "No quantitative localization, delivery-success, or endurance measurements are included in the existing portfolio.",
    result:
      "In progress. The public record documents the system stack and firmware contribution, rather than a validated deployment outcome.",
    lesson:
      "A robot’s behavior depends on the interfaces between firmware, sensing, and its operating environment.",
  },
};

export const otherResearchSections: Record<string, Section[]> = {
  "drone-crash-monte-carlo": [
    {
      "title": "Overview",
      "body": [
        "DDF — Drone Drop Finder — turns offline crash simulations into an embedded prediction interface. The PC application estimates where an aircraft may land after total thrust loss; a C99 library interpolates the resulting distributions on the controller.",
        "The EngrXiv preprint was posted on 8 November 2026 (DOI 10.31224/8747). It describes the offline-to-embedded workflow and distinguishes empirical crash-distance percentiles from the embedded library’s normal-approximation radius. The original four-page IESBJ report and the public DDF implementation remain available as supporting resources."
      ]
    },
    {
      "title": "Problem definition",
      "body": [
        "The last GPS position is a starting point for a search, not necessarily an impact point. Horizontal momentum, wind, and turbulence can move an unpowered aircraft during descent."
      ]
    },
    {
      "title": "Research motivation",
      "body": [
        "Computing many rigid-body trajectories on a PC allows the expensive simulation to happen offline. Firmware then answers a small state-to-distribution query using a lookup table instead of solving a Monte Carlo problem in flight."
      ]
    },
    {
      "title": "System architecture",
      "body": [
        "The C#/.NET 8 simulator separates Domain, Physics, Application, IO, Visualization, and App projects. BepuPhysics2 integrates the rigid body; grid sweeps produce trial CSVs for library/drone_drop.c and drone_drop.h.",
        "The C library loads CSV data at boot, aggregates per-cell statistics, and estimates intermediate flight states through trilinear interpolation. Compile-time defaults bound the grid to 20 altitude × 15 horizontal-speed × 10 vertical-speed levels. The implementation uses static arrays rather than heap allocation."
      ]
    },
    {
      "title": "Methodology",
      "body": [
        "The failure model removes all motor thrust and retains gravity plus isotropic quadratic drag. Each trial samples wind speed and bearing, with Dryden turbulence added to the wind field. Impact coordinates are recorded relative to the failure location.",
        "Aircraft mass, drag coefficient, and reference area parameterize the model. The embedded API takes altitude, horizontal speed, and vertical speed. The header documents positive vertical speed as climbing; integrations must reconcile this with GPS down-velocity conventions."
      ]
    },
    {
      "title": "Experimental setup",
      "body": [
        "Report Table 1 uses a 0.6 kg aircraft, drag coefficient 1.1, and reference area 0.03 m². The reported sweep has eight altitude levels from 10.4 to 120.3 m and eight cruise-speed levels from 0 to 20 m/s.",
        "Approximately 983 trials per combination produce 62,912 simulated trials. These settings belong to the report’s dataset, rather than every possible LUT generated by the software."
      ]
    },
    {
      "title": "Results",
      "body": [
        "Across the report’s simulation dataset, mean fall distance is 20.33 m, standard deviation 15.0 m, and reported p95 distance 49.02 m. Table 2 breaks down the distribution by altitude.",
        "At the specific 57.5 m / 8.57 m/s convergence condition, the reported sample mean is 17.264 m after 983 trials. This condition differs from the altitude-aggregated row below and should not be substituted for it."
      ]
    },
    {
      "title": "Discussion",
      "body": [
        "drone_drop_predict() returns forward/lateral mean offsets, standard deviations, mean radial distance, and an estimated p95 radius. Body-relative offsets need to be rotated by heading before being interpreted on a world-coordinate map.",
        "The library computes its radius using mean distance plus 1.6449 times radial standard deviation. That normal approximation does not itself establish calibrated 95% coverage in physical crashes. The report’s proposed STM32F405, NEO-M9N, and SD/FatFS integration is distinct from measured on-aircraft validation."
      ]
    },
    {
      "title": "Limitations",
      "body": [
        "Isotropic drag omits attitude-dependent aerodynamics, and total thrust loss excludes partial-motor failures. The report explicitly states that field verification through actual crash experiments was not performed.",
        "The preprint explicitly distinguishes simulation-based prediction from field-validated safety guarantees. Memory footprint and integration targets are reported design characteristics, not newly measured portfolio benchmarks."
      ]
    },
    {
      "title": "References and resources",
      "body": [
        "Publication: Muwon Lee, Rigid-Body Simulation-Based Probabilistic Analysis of Drone Crash Impact Points and Its Embedded System Application, EngrXiv v1, 8 November 2026, DOI 10.31224/8747. Supporting sources: the original IESBJ report, Sections 3–7 and Tables 1–4; the public DDF README; library/drone_drop.h and drone_drop.c. Source links identify the code revision used for this write-up."
      ]
    }
  ],
  "samara-autorotation": [
    {
      "title": "Overview",
      "body": [
        "A samara-inspired emergency descent device combines passive autorotation with powered lateral guidance. The report documents mechanical prototypes, an STM32 control-circuit design, and a C/Python simulation."
      ]
    },
    {
      "title": "Problem definition",
      "body": [
        "At low altitude, an emergency descent system has little time to deploy or decelerate. The design explores immediate autorotation and steering away from modeled ground personnel."
      ]
    },
    {
      "title": "Research motivation",
      "body": [
        "Maple-seed descent motivates asymmetric blade loading. A passive mode provides autorotation without electrical power; a powered mode adds cyclic flap control and thermal-image-based guidance."
      ]
    },
    {
      "title": "System architecture",
      "body": [
        "The V4.1 design uses two blades with 5°/35° pitch and trailing-edge deflection flaps. The report separates thermal blob detection, IMU azimuth correction, cyclic commands, per-blade gain compensation, and STM32 servo PWM.",
        "The proposed sensing path uses an MLX90640 32 × 24 thermal camera. The report describes a completed circuit design; physical PCB fabrication is a later step, not a completed-board claim."
      ]
    },
    {
      "title": "Methodology",
      "body": [
        "The simulation connects a C physics engine to Python visualization over TCP. Disk-loading and blade-element approximations drive descent and lateral flap response.",
        "Mechanical iteration changes blade material, stiffness, hub size, and pitch asymmetry. Reported prototype observations are separate from the simulated impact-energy and separation metrics."
      ]
    },
    {
      "title": "Experimental setup",
      "body": [
        "The nine-run simulation uses a 30 m initial altitude, 220 mm blade radius, 300 g payload, 5°/35° pitch, air density 1.225 kg/m³, and uniform wind disturbances up to ±2 m/s.",
        "The report also describes preliminary drop observations, including a roughly 6 m initial prototype drop and full rotation of V4.1 from roughly 2 m. Those observations do not establish a certified minimum deployment altitude."
      ]
    },
    {
      "title": "Results",
      "body": [
        "Report Table 3 records nine simulated runs: mean impact kinetic energy 1.20 J and mean nearest-person distance 9.15 m. The original result page below preserves the simulator screenshots, conditions, and individual-run table.",
        "These are modeled outcomes, not instrumented real-aircraft impact measurements or validated person-avoidance performance."
      ]
    },
    {
      "title": "Discussion",
      "body": [
        "The engineering contribution connects asymmetric mechanical geometry, cyclic control timing, and a simulation interface. A useful next validation boundary is the gap between modeled flap authority and the physical mechanism."
      ]
    },
    {
      "title": "Limitations",
      "body": [
        "The report identifies passive flap locking, minimum autorotation onset altitude, folding deployment, and real-aircraft drop tests as further work. A thermal view inside a simulator is not evidence of a deployed airborne detection system."
      ]
    },
    {
      "title": "References and resources",
      "body": [
        "The IESBJ report is the primary source for the prototype history, geometry, architecture, and nine-run results."
      ]
    }
  ],
  "imu-integration": [
    {
      "title": "Overview",
      "body": [
        "How much does a higher-order integration rule help when acceleration is noisy? This study compares Euler, trapezoidal, and Simpson integration using a C quadrotor simulator and a separate Python Monte Carlo analysis."
      ]
    },
    {
      "title": "Problem definition",
      "body": [
        "Double integration turns accelerometer noise and bias into growing position error. Improving discretization order does not necessarily address that sensor-driven error."
      ]
    },
    {
      "title": "Research motivation",
      "body": [
        "The aim is to distinguish mathematical truncation error from practical sensor-noise limits before spending MCU computation on a higher-order integrator."
      ]
    },
    {
      "title": "System architecture",
      "body": [
        "The C simulation separates RK4 vehicle dynamics, cascaded PID control, IMU measurement generation, three integration methods, and CSV logging. Python scripts visualize flight and sweep sampling intervals.",
        "imu_sim.c includes white noise scaled by inverse square-root sample interval, Gauss–Markov bias, vibration, quantization, and cross-axis coupling. These are modeled sensor effects, not recordings from an actual MPU6050 flight."
      ]
    },
    {
      "title": "Methodology",
      "body": [
        "integrator.c implements left-sample Euler, trapezoidal averaging, and alternating Simpson updates with a trapezoidal intermediate step. The analysis separately examines noise-free convergence and noisy double integration.",
        "The Python study sweeps time steps from 1 to 100 ms across 80 Monte Carlo trials. The full drone mission and the analytic-input time-step sweep use different trajectories and durations; their RMSE values are separate evaluations."
      ]
    },
    {
      "title": "Experimental setup",
      "body": [
        "Report Table 5 describes a 35 s simulated mission at a 5 ms time step. Its noise model is based on MPU6050-inspired parameters. Table 6 reports the separate time-step sweep."
      ]
    },
    {
      "title": "Results",
      "body": [
        "In the report’s 35 s mission, RMSE is 3.283 m for Euler, 3.283 m for trapezoidal, and 3.199 m for Simpson. In the separate noisy time-step sweep at 5 ms, the values are 0.1080, 0.1078, and 0.1082 m respectively.",
        "The study’s main observation is that sensor noise can dominate the gain from integration order. The smaller sweep errors must not be described as the full mission’s localization accuracy."
      ]
    },
    {
      "title": "Discussion",
      "body": [
        "The white-noise analysis predicts position variance proportional to noise-density squared times duration cubed, without a leading dependence on sampling interval at fixed noise density. This explains why merely reducing the integration step can encounter a noise floor.",
        "The report favors trapezoidal integration as a computational compromise. That recommendation concerns this model and task, rather than every inertial-navigation system."
      ]
    },
    {
      "title": "Limitations",
      "body": [
        "The model does not establish real-drone navigation performance, and inertial drift still requires appropriate estimation or external observations. Nominal mathematical convergence orders apply to the noise-free setting.",
        "The repository README and report describe different mission durations and headline error magnitudes. The values here are explicitly attributed to the report’s tables; they are not presented as a fresh rerun of the current code."
      ]
    },
    {
      "title": "References and resources",
      "body": [
        "Sources: IMU-Simulator README, src/imu_sim.c, src/integrator.c, scripts/analysis.py, and docs/Report_EN.pdf, especially Tables 5–6. The exact reviewed revision is linked below."
      ]
    }
  ],
  "lipo-thermal-guard": [
    {
      "title": "Overview",
      "body": [
        "An embedded-oriented battery-modeling study combines equivalent-circuit estimation, an extended Kalman filter, a reaction-rate proxy, and adaptive output limiting. Python processes public discharge data; C implements the estimation and control pipeline."
      ]
    },
    {
      "title": "Problem definition",
      "body": [
        "Voltage alone does not describe a battery’s state of charge, resistance growth, or thermal risk under changing load. The project studies how modeled state estimates can inform a response policy."
      ]
    },
    {
      "title": "Research motivation",
      "body": [
        "The research connects battery degradation estimation with high-current FPV use, while separating dataset comparisons and synthetic flight profiles from physical battery-abuse validation."
      ]
    },
    {
      "title": "System architecture",
      "body": [
        "A 1RC equivalent circuit feeds a five-state EKF with SOC, RC voltage, R0, R1, and C1. Resistance-based SOH is passed to an Arrhenius-style accumulated-reaction model.",
        "controller.c applies NORMAL / WARNING / CRITICAL states with output limits of 100%, 70%, and 0%. The prototype tests these policies in software; it does not demonstrate a flight-qualified motor-control or fire-prevention system."
      ]
    },
    {
      "title": "Methodology",
      "body": [
        "Python derives OCV lookup tables and ECM parameters from NASA PCoE discharge records. C11 code performs estimation, a modeled remaining-time calculation, and policy updates. A separate RK4 FPV simulator supplies synthetic load and temperature profiles.",
        "The reported comparisons cover 1RC versus 2RC circuits, coulomb counting versus EKF SOC, resistance- versus capacity-based SOH, temperature thresholds versus reaction-model alerts, and fixed versus adaptive output."
      ]
    },
    {
      "title": "Experimental setup",
      "body": [
        "The report uses NASA PCoE batteries B0005, B0006, B0007, and B0018, with a reported 168-cycle evaluation. A separate simulator repeats a hardcoded freestyle sequence.",
        "The dataset’s slow sampling and the simulator’s simplified current and temperature models are part of the experimental conditions. Neither supplies measured FPV thermal-runaway onset times."
      ]
    },
    {
      "title": "Results",
      "body": [
        "The report describes approximately 22% lower SOC RMSE for EKF than coulomb counting, and 34% lower cumulative modeled risk-exposure time under adaptive limiting. These are the report’s comparison metrics, not independently verified safety outcomes.",
        "The original comparison page below shows the resistance-based SOH, alert behavior, and policy comparison. Simulated time-to-critical over repeated endurance sequences must not be interpreted as physical flight endurance or a calibrated countdown to fire."
      ]
    },
    {
      "title": "Discussion",
      "body": [
        "The source implements the Arrhenius term with fixed reaction parameters and a degradation multiplier. That calculation is a model output whose physical calibration requires separate evidence.",
        "The adaptive policy illustrates how estimates can affect system behavior. Cutting output in a simulation is distinct from establishing a safe response for an airborne aircraft."
      ]
    },
    {
      "title": "Limitations",
      "body": [
        "The report notes roughly 0.056 Hz dataset sampling and float-precision effects that can skip the WARNING state. Real-time STM32 deployment and actual FPV flight-data validation are further work.",
        "NASA discharge-data comparison and synthetic flight simulation do not validate real thermal-runaway prevention. No physical prevention effectiveness or deployment qualification is claimed here."
      ]
    },
    {
      "title": "References and resources",
      "body": [
        "Sources: FPV-LiPo-Thermal-Runaway-Guard README, c/src/ekf.c, arrhenius.c, controller.c, and docs/Report_EN.pdf. The reviewed source revision and report are linked below."
      ]
    }
  ]
};
