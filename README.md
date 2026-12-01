# SILENT 350 무소음 독서대 소개 페이지

대학생과 수험생을 위한 초경량 무소음 3단 각도 조절 독서대 **SILENT 350** 제품 소개 페이지입니다.

## GitHub Pages 배포 방법 (2가지 중 선택)

### 방법 1. GitHub Actions 자동 배포 (권장)
1. 이 프로젝트를 GitHub 저장소에 업로드(`git push`)합니다.
2. GitHub 저장소 **Settings → Pages**로 이동합니다.
3. **Build and deployment**의 **Source**를 **GitHub Actions**로 선택합니다.
4. `main`(또는 `master`) 브랜치에 푸시되면 `.github/workflows/deploy.yml`이 자동 실행되어 배포됩니다.

### 방법 2. `/docs` 폴더 브랜치 배포 (별도 빌드 설정 없이 바로 게시)
1. GitHub 저장소 **Settings → Pages**로 이동합니다.
2. **Build and deployment**의 **Source**를 **Deploy from a branch**로 선택합니다.
3. Branch를 **`main`**, 폴더를 **`/docs`**로 선택하고 **Save**를 누릅니다.
   - 코드를 수정한 뒤 `/docs` 폴더를 갱신하려면 `npm run build:pages`를 실행하세요.

## 로컬 빌드 확인

```bash
npm install --legacy-peer-deps
npm run build
npm run preview
```
