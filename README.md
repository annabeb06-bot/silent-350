# SILENT 350 무소음 독서대 소개 페이지

대학생과 수험생을 위한 초경량 무소음 3단 각도 조절 독서대 **SILENT 350** 제품 소개 페이지입니다.

## GitHub Pages 배포 방법

1. 이 프로젝트를 GitHub 저장소(Repository)에 업로드(`git push`)합니다.
2. GitHub 저장소 상단 **Settings** → 왼쪽 메뉴 **Pages**로 이동합니다.
3. **Build and deployment**의 **Source**를 **GitHub Actions**로 선택합니다.
4. `main`(또는 `master`) 브랜치에 푸시되면 `.github/workflows/deploy.yml`이 자동으로 실행되어 `dist/` 결과물을 GitHub Pages에 배포합니다.

## 로컬 빌드 확인

```bash
npm install
npm run build
npm run preview
```
