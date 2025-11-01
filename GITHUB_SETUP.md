# GitHub에 프로젝트 올리기 가이드

## 단계별 가이드

### 1. Git 저장소 초기화

```bash
git init
```

### 2. 파일 추가 및 첫 커밋

```bash
# 모든 파일 추가
git add .

# 첫 커밋
git commit -m "Initial commit: 프랭클린 플래너 스타일 다이어리 앱"
```

### 3. GitHub에서 새 저장소 생성

1. https://github.com 에서 로그인
2. 우측 상단 `+` 버튼 → `New repository` 클릭
3. Repository name 입력 (예: `planner-diary` 또는 `v0-memoapp1`)
4. Public 또는 Private 선택
5. **"Initialize this repository with a README" 체크하지 말기** (이미 README가 있음)
6. `Create repository` 클릭

### 4. GitHub 저장소 연결 및 푸시

GitHub에서 생성된 저장소 URL을 복사한 후:

```bash
# 원격 저장소 연결 (YOUR_USERNAME과 YOUR_REPO_NAME을 실제 값으로 변경)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# 기본 브랜치를 main으로 설정
git branch -M main

# GitHub에 푸시
git push -u origin main
```

## 예시

```bash
# 저장소 초기화
git init

# 파일 추가
git add .

# 커밋
git commit -m "Initial commit: 프랭클린 플래너 스타일 다이어리 앱"

# GitHub 저장소 연결 (예시)
git remote add origin https://github.com/yourusername/planner-diary.git

# 브랜치 설정
git branch -M main

# 푸시
git push -u origin main
```

## 이후 업데이트 방법

코드를 수정한 후:

```bash
git add .
git commit -m "변경 사항 설명"
git push
```

## GitHub Pages로 배포하기 (선택사항)

1. GitHub 저장소 → Settings
2. 왼쪽 메뉴에서 `Pages` 클릭
3. Source에서 `GitHub Actions` 선택
4. `.github/workflows/deploy.yml` 파일이 있으면 자동으로 배포됩니다

또는 수동으로:

1. `npm run build` 실행
2. `dist` 폴더 내용을 GitHub Pages에 업로드

