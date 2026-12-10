# 내화물 마모·설비 해석 대시보드

## 목적
설비별 내화물 구조·재질·운전조건·손상 메커니즘을 연결하고, 도면 및 제조사 자료에 근거한 열·구조 해석 준비상태를 추적하는 대시보드입니다. 가열로 생산시퀀스·MILP 정비 최적화 기능도 포함합니다.

## 군포 소각로 실도면 기반 기록
- [군포 소각로 도면·내화물·ANSYS 기록](incinerator-gunpo.html)
- [도면 NOTE 2.1~2.17 및 2.3 측벽 분석](docs/INCINERATOR_GUNPO_DRAWING_AND_ANSYS.md)
- [2.3 측벽 제조사 열전도율 데이터](data/incinerator_2_3_materials.csv)
- 원본 도면 식별: HD-FS-IN-001 (REFRACTORY LINING ASSEMBLY), HD-FS-BL-005 (DETAIL REFRACTORY LINING & ANCHOR WELDING).
- 2.3 측벽: SC-90 150 mm + B-5 125 mm + B-2 125 mm + KOSALITE-20VS 100 mm = 500 mm.
- ANSYS Mechanical 준비 기록: 4 Bodies, 408 nodes / 299 elements, mesh 생성 완료. 네 Body의 Structural Steel 기본 할당을 교체해야 하며, Solver는 실행되지 않았습니다.
- 제조사 열전도율은 제공된 시험 온도점으로만 기록합니다. 단일 온도점 값을 온도의존 실측 곡선으로 간주하지 않습니다.

## 가열로 MILP
가열로 4대의 생산능력과 A/B 강종군별 생산시퀀스를 연결해 정비 대상과 착수 시점을 MILP로 계산합니다. 상세 수식과 입력 가정은 대시보드의 가열로 MILP 탭을 참조하세요.

## 해석 데이터 품질 원칙
- 도면 치수, 제조사 물성, 모델링 가정, 미확정 항목을 분리합니다.
- 가스 온도와 내화물 표면 온도를 혼동하지 않습니다.
- 제조사에서 제공하지 않은 k(T), 밀도 단위, 열팽창계수, 탄성계수, 접촉조건을 임의로 확정하지 않습니다.
- Solver 미실행 모델은 해석 결과로 표시하지 않습니다.
- 계산 결과는 설비 안전·품질 승인, 현장 검사 및 제조사 시공/건조 절차를 대체하지 않습니다.

## 기술
- HTML / CSS / JavaScript
- GLPK.js (MILP solver)
- Ansys Mechanical / PyFluent-MCP 작업 절차 및 결과 문서화
