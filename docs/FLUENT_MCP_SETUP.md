# PyFluent-MCP 연동 가이드

이 저장소의 GitHub Pages 대시보드는 정적 웹사이트입니다. 브라우저가 사용자의 PC에서 Fluent Solver를 직접 실행하거나 MCP STDIO 프로세스를 시작할 수는 없습니다. 따라서 이 통합은 **대시보드의 작업 가이드/프롬프트 + 사용자의 로컬 MCP Host(VS Code/Cursor 등) + 로컬 Fluent** 구조로 구성합니다.

## 1. 사전 조건
- Windows 또는 Linux PC에 Ansys Fluent가 설치되어 있고 유효한 라이선스가 있어야 합니다.
- Python 3.12 이상
- VS Code(Copilot MCP 지원) 또는 Cursor 등 MCP Host
- Fluent Case/Data 파일은 로컬 PC에서 접근 가능해야 합니다.

## 2. 설치 (Windows PowerShell)
```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install ansys-fluent-mcp
```

## 3. VS Code MCP 설정 (STDIO 권장)
프로젝트의 `.vscode/mcp.json` 또는 사용자 MCP 설정에 아래를 추가합니다.
```json
{
  "servers": {
    "ansys-fluent-mcp": {
      "type": "stdio",
      "command": "uvx",
      "args": [
        "--from",
        "ansys-fluent-mcp",
        "ansys-fluent-mcp"
      ]
    }
  }
}
```
환경에 따라 `uv` 설치가 필요합니다. 이미 가상환경에 패키지를 설치했다면 `command`를 해당 가상환경의 `ansys-fluent-mcp.exe` 절대경로로 지정할 수 있습니다.

## 4. HTTP transport (선택)
신뢰할 수 있는 로컬 환경에서만 사용합니다.
```powershell
ansys-fluent-mcp --transport http --host 127.0.0.1 --port 8000
```
HTTP transport를 시작하는 것만으로 대시보드 브라우저와 연결되는 것은 아닙니다. MCP Host가 해당 서버에 연결해야 하며, 공개 네트워크에 인증/TLS 없이 노출하지 마세요.

## 5. 첫 연결 및 점검 프롬프트
1. `session_status`로 연결 상태를 확인합니다.
2. `connect`로 Fluent를 시작하거나 기존 세션에 연결합니다.
3. `solver_status`, `get_state`, `mesh_quality`, `list_fields`로 상태를 확인합니다.
4. 원본 Case/Data를 복사한 작업본에서만 변경·계산합니다.

## 6. 내화물 열전달 파일럿 권장 순서
1. Case/Data 파일과 경계조건을 확인하고 원본을 보존합니다.
2. Mesh quality와 zone/boundary 목록을 점검합니다.
3. 에너지 방정식, 재료 물성, 벽면 경계조건이 실제 모델과 일치하는지 검토합니다.
4. 기준 조건에서 수렴성과 에너지 수지를 확인합니다.
5. 벽면 온도와 heat flux를 추출합니다.
6. 유량/입구온도/열부하를 한 번에 하나씩 변경해 민감도를 비교합니다.
7. 열응력·열충격·화학침식은 별도 물성 및 구조/화학 모델이 필요하므로 CFD 온도만으로 손상률이나 잔여수명을 단정하지 않습니다.

## 7. 안전 및 모델 한계
- 첫 실행은 읽기/점검 위주로 진행하고, 코드 실행이나 Case 변경은 사용자 확인 후 수행합니다.
- MCP의 `run_code`는 검증된 실행 경로를 제공하지만, 물리 모델의 타당성이나 결과의 현장 적합성을 보증하지 않습니다.
- 내화물 손상 예측에는 열전도율, 비열, 열팽창계수, 탄성계수, 고온강도, 마모/부식 자료와 실측 보수 이력이 필요합니다.
- 1,200°C/300°C 같은 값은 가스/표면/벽체 내부/외기 중 어느 위치의 온도인지 경계조건으로 명확히 구분해야 합니다.

## 공식 자료
- https://github.com/ansys/pyfluent-mcp
- https://fluent-mcp.docs.pyansys.com/
