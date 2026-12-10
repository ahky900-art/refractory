# 군포 소각로 실도면 기반 내화물·ANSYS 기록

## 원본 도면 식별
- 1페이지: **REFRACTORY LINING ASSEMBLY**, 도면번호 **HD-FS-IN-001**, 날짜 1999-08-03, 축척 1:60, 단위 mm.
- 2페이지: **DETAIL REFRACTORY LINING & ANCHOR WELDING**, 도면번호 **HD-FS-BL-005**, 날짜 1999-08-06, 축척 1:25.
- 도면 프로젝트 표기: 군포 쓰레기 소각시설 건설공사.

## 도면 NOTE 2.1–2.17
| NOTE | 부위 | 도면 재질·두께 (mm) | 합계 (mm) |
|---|---|---|---:|
| 2.1 | Refuse feeding table | SC-90 145 + B-2 65 + H.T.B 25 + S.I.B 50 | 285 |
| 2.2 | Refuse feed area | SC-90 327.5 + B-2 125 + KOSALITE-20VS 105 | 557.5 |
| 2.3 | Side wall | SC-90 150 + B-5 125 + B-2 125 + KOSALITE-20VS 100 | **500** |
| 2.4 | Side wall of furnace | CRT-SC70 72 | 72 |
| 2.5 | Side wall of furnace | CRT-SC30 72 | 72 |
| 2.6 | Roof of furnace | CRESTO-75 102 | 102 |
| 2.7 | Front, rear and walls | CRT-SC70 72 | 72 |
| 2.8 | Rear wall | HX-34HD 150 + B-5 65 + B-2 230 + KOSALITE-20VS 125 | **570** |
| 2.9 | Ash fall chute | HX-34HD 115 + H.T.B 25 + S.I.B 50 | 190 |
| 2.10 | Ash hopper | KOSACAST-SP 140 + S.I.B 50 | 190 |
| 2.11 | Burner wall box | CRESTO-75 200 | 200 |
| 2.12 | Inspection hole | KOSACAST-SP | thickness not shown |
| 2.13 | Access doors | KOSALITE-20VS | thickness not shown |
| 2.14 | Lower header front wall | CRESTO-75 72 | 72 |
| 2.15 | Lower header rear wall | CRESTO-75 72 | 72 |
| 2.16 | Header division wall | CRT-SC70 72 | 72 |
| 2.17 | Header boiler roof | CRT-SC70 72 | 72 |

## 도면 치수 해석 원칙
1페이지에 전체 상부 길이 18,010 mm, 하부 측면도 길이 12,245 mm, 정면도 폭 5,300 mm, 수직 치수 17,100 mm 등이 각각 표시되어 있다. 이 치수들은 서로 다른 투영도·기준선의 값이므로 곧바로 하나의 XYZ 외형 치수로 조합하지 않는다. 3D 재구성 전에 투영도 대응과 기준선을 확인한다.

2페이지 HD-FS-BL-005는 2.6 roof 및 2.7 wall의 단면 A-A, Detail B/C/D/X/Y와 Anchor Item 1/2를 표시한다. SUS310/SUS304 재질 표기 및 일부 길이·직경 치수가 있으나, 모든 앵커의 전체 3D 배치·용접 상세를 확정할 정보는 충분하지 않다. 확인되지 않은 피치·깊이·용접 크기를 임의로 생성하지 않는다.

## 2.3 Side Wall — ANSYS 준비 모델
- SC-90: 150 mm, X=0–150 mm
- B-5: 125 mm, X=150–275 mm
- B-2: 125 mm, X=275–400 mm
- KOSALITE-20VS: 100 mm, X=400–500 mm
- 합계: 500 mm
- 높이: 1,000 mm (원본 NOTE에 명시되지 않은 대표 모델링 가정)
- 4개 독립 Body, 인접 경계 gap 미검출
- Mesh: 408 nodes / 299 elements
- Skewness min 0.000000815 / max 0.026296 / avg 0.001849
- Mesh generated; solver **not run**.

### 현재 ANSYS 유효성 상태
현재 네 Body 모두 Structural Steel 기본 할당 상태였다는 모델 검사 기록이 있다. 이는 내화물 재료에 유효하지 않으므로 교체 전 해석 결과를 산출하거나 보고하지 않는다.

## 제조사 제공 열전도율
환산: 1 kcal/(m·h·°C) = 1.163 W/(m·K).

| 재료 | 원본 열전도율 | 환산값 | 데이터 한계 |
|---|---|---|---|
| SC-90 (CARUX SiC) | 14 @ 350°C | 16.282 W/m·K | 단일 온도점 |
| B-5 (Class B IFB) | 0.23 @ 350°C | 0.26749 W/m·K | 단일 온도점 |
| B-2 (Class B IFB) | 0.18 @ 350°C | 0.20934 W/m·K | 단일 온도점 |
| KOSALITE-20VS | 0.15 @ 250°C; 0.18 @ 550°C; 0.21 @ 800°C | 0.17445; 0.20934; 0.24423 W/m·K | 3개 온도점 |

기타 제조사 표기:
- SC-90: bulk density 2.55, apparent porosity 16%, cold crushing strength 800 kg/cm², RUL 1,600°C, thermal expansion 0.4% at 1,000°C.
- B-5: bulk density 표기 0.80, cold crushing strength 25 kg/cm², reheating shrinkage <2.0% at 1,300°C.
- B-2: bulk density 표기 0.70, cold crushing strength 25 kg/cm², reheating shrinkage <2.0% at 1,000°C.
- KOSALITE-20VS: max service temperature 1,100°C, dry material required 0.80 ton/m³, permanent linear change -0.8% at 1,000°C × 3 h.
- 일부 bulk-density/strength 행의 부등호 및 밀도 단위는 제공 이미지에서 완전 명확하지 않아 원본 제조사 데이터시트로 확인해야 한다.
- SC-90/B-5/B-2의 350°C 값은 1,000°C까지의 온도의존 곡선이 아니다. KOSALITE의 800°C 초과 외삽 역시 제조사 실측 데이터가 아니다.

## 열해석 경계조건 상태
- Steady-State Thermal.
- Hot side: x=0 mm, gas temperature 1,000°C provided. Convection coefficient and/or radiation definition missing. Gas temperature must not be imposed as the refractory surface temperature without justification.
- Cold side: x=500 mm. Ambient temperature and convection coefficient or alternative boundary condition missing.
- Top/bottom: 1,000 mm height is a representative-section assumption; adiabatic edges require explicit approval.
- Layer interfaces: perfect thermal contact vs contact resistance not confirmed.
- Initial temperature is not a required steady-state input; it matters for transient analysis.
- 2D geometry already represents physical layer widths. Do not apply shell thickness again without confirming body formulation.

## 승인 전 작업
1. SC-90/B-5/B-2 high-temperature k(T) data, or explicitly approve a limited preliminary constant-k assumption.
2. KOSALITE k(T) above 800°C or a defined no-extrapolation limit.
3. Hot-side convection/radiation and cold-side ambient/convection.
4. Top/bottom edge and layer-contact assumptions.
5. Remove Structural Steel and assign four separate refractory materials.
6. Mesh refinement/convergence check.
7. Only then run and report Solver.

**Status:** Geometry and initial mesh prepared; manufacturer data partially available; material assignment and boundary conditions incomplete; solver not run.
