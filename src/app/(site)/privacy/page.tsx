import type { Metadata } from "next";
import content from "@/styles/content.module.scss";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description: "국방컨벤션 개인정보처리방침",
  alternates: { canonical: "/privacy" },
};

const ARTICLES = [
  ["purpose", "개인정보의 처리 목적"],
  ["period", "개인정보의 처리 및 보유기간"],
  ["third-party", "개인정보의 제3자 제공"],
  ["outsourcing", "개인정보처리의 위탁"],
  ["rights", "정보주체와 법정대리인의 권리·의무 및 행사방법"],
  ["items", "처리하는 개인정보 항목"],
  ["destruction", "개인정보의 파기"],
  ["safety", "개인정보의 안전성 확보 조치"],
  ["cookie", "개인정보 자동 수집 장치의 설치·운영 및 거부에 관한 사항"],
  ["officer", "개인정보 보호책임자 등"],
  ["request", "개인정보 열람 청구를 접수·처리하는 부서"],
  ["remedy", "권익침해 구제방법"],
  ["cctv", "영상정보처리기기 설치·운영"],
  ["changes", "개인정보 처리방침 변경"],
] as const;

const title = (index: number) => `${index + 1}. ${ARTICLES[index][1]}`;

const AGENCIES = [
  {
    name: "개인정보 침해신고센터 (한국인터넷진흥원 운영)",
    site: "privacy.kisa.or.kr",
    tel: "118",
  },
  {
    name: "개인정보 분쟁조정위원회",
    site: "www.kopico.go.kr",
    tel: "1833-6972",
  },
  { name: "대검찰청 사이버수사과", site: "www.spo.go.kr", tel: "1301" },
  { name: "경찰청 사이버안전국", site: "cyberbureau.police.go.kr", tel: "182" },
];

const CCTV: [string, string][] = [
  ["설치 목적", "시설안전 및 화재예방"],
  [
    "설치 대수, 위치 및 촬영범위",
    "국방컨벤션 내·외 주요시설물 촬영범위로 32대 설치 (공개된 장소)",
  ],
  ["관리책임자, 담당부서 및 접근권한자", "국방컨벤션 운영지원부장"],
  ["촬영시간", "24시간 촬영"],
  ["보관기간", "촬영시부터 21일"],
  ["보관 장소 및 처리방법", "국방컨벤션 방재실 보관 및 처리"],
  [
    "정보주체의 영상정보 열람 등 요구에 대한 조치",
    "개인영상정보열람·존재 확인청구로 신청하여야 하며, 정보주체의 자신이 촬영된 경우 명백히 정보주체의 생명·신체·재산 이익을 위해 필요한 경우에 한해 열람을 허용함",
  ],
  [
    "영상정보 보호를 위한 기술적·관리적·물리적 조치",
    "내부관리계획의 수립, 접근통제 및 접근권한 제한, 보관시설 마련 및 잠금장치 설치 등",
  ],
  ["영상정보 확인방법", "국방컨벤션 운영지원부"],
];

export default function PrivacyPage() {
  return (
    <main className={styles.inner}>
      <header className={styles.head}>
        <p className={styles.en}>Privacy Policy</p>
        <h1 className={styles.title}>개인정보처리방침</h1>
      </header>

      <p className={styles.intro}>
        국방컨벤션은 개인정보 보호법 제30조에 따라 정보주체의 개인정보를
        보호하고 이와 관련한 고충을 신속하고 원활하게 처리할 수 있도록 다음과
        같이 개인정보 처리방침을 수립 및 공개합니다.
      </p>

      <nav className={styles.toc} aria-label="목차">
        <ol>
          {ARTICLES.map(([id], i) => (
            <li key={id}>
              <a href={`#${id}`}>{title(i)}</a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="purpose" className={styles.article}>
        <h2>{title(0)}</h2>
        <p>
          ① 국군복지단 국방컨벤션(이하 국방컨벤션)은 국방컨벤션 운영·관리를
          위하여 최소한의 개인정보를 수집하여 처리합니다. 개인정보는 목적 이외의
          용도로는 이용되지 않으며, 이용 목적이 변경되는 경우에는 『개인정보
          보호법』 제18조에 따라 별도의 동의를 받는 등 필요한 조치를 이행할
          예정입니다.
        </p>
        <p>
          ② 국방컨벤션이 『개인정보 보호법』 제32조에 따라 등록·공개하는
          개인정보파일의 처리 목적은 다음과 같습니다.
        </p>
        <div className={content.tableWrap}>
          <table className={`${content.table} ${content.wide}`}>
            <thead>
              <tr>
                <th>순번</th>
                <th>파일명</th>
                <th>운영근거</th>
                <th>처리 목적</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>국방컨벤션 웨딩/연회 예약 및 실시 현황</td>
                <td>정보주체의 동의</td>
                <td>국방컨벤션 운영·관리</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section id="period" className={styles.article}>
        <h2>{title(1)}</h2>
        <p>
          ① 국방컨벤션은 법령에 따른 개인정보 보유·이용 기간 또는 정보주체로부터
          개인정보를 수집 시에 동의 받은 개인정보 보유·이용기간 내에서
          개인정보를 처리·보유합니다.
        </p>
        <p>② 개인정보 처리 및 보유기간은 다음과 같습니다.</p>
        <ul className={styles.dash}>
          <li>국방컨벤션 웨딩/연회 예약 및 실시현황: 5년</li>
        </ul>
      </section>

      <section id="third-party" className={styles.article}>
        <h2>{title(2)}</h2>
        <p>
          ① 국방컨벤션은 정보주체의 동의, 법률의 특별한 규정 등 『개인정보
          보호법』 제17조 및 제18조에 해당하는 경우에만 개인정보를 제3자에게
          제공합니다.
        </p>
        <p>② 개인정보의 제3자 제공 내용 및 세부내용은 다음과 같습니다.</p>
        <dl className={styles.box}>
          <dt>《국방컨벤션 웨딩 예약내역》</dt>
          <dd>
            개인정보를 제공받는 자: 라비쥬마리에, 스튜디오 아이리스, 포레스트
            힐, 늘꽃사랑
          </dd>
          <dd>제공받는 자의 개인정보 이용목적: 웨딩 서비스 제공</dd>
          <dd>
            제공하는 개인정보 항목: 성명, 생년월일, 주소, 전화번호, 이메일
          </dd>
          <dd>제공받는 자의 보유·이용기간: 계약 종료 시까지</dd>
        </dl>
        <p>
          ③ 또한 제1항에 관한 사항은 우리 홈페이지의 공지사항에 수시로
          공고합니다.
        </p>
      </section>

      <section id="outsourcing" className={styles.article}>
        <h2>{title(3)}</h2>
        <p>
          ① 국방컨벤션은 원활한 개인정보 업무 처리를 위하여 다음과 같이 개인정보
          처리업무를 위탁하고 있습니다.
        </p>
        <dl className={styles.box}>
          <dt>《국방컨벤션 웨딩 예약내역》</dt>
          <dd>위탁 받는자(수탁자): 이젤디자인</dd>
          <dd>위탁업무 내용: 인터넷 서버 대여 및 홈페이지 관리</dd>
        </dl>
        <p>
          ② 국방컨벤션은 위탁계약 체결시 『개인정보 보호법』 제26조에 따라
          위탁업무 수행 목적 외 개인정보 처리금지, 기술적·관리적 보호조치,
          재위탁 제한, 수탁자에 대한 관리·감독, 손해배상 등 책임에 관한 사항을
          계약서 등 문서에 명시하고, 수탁자가 개인정보를 안전하게 처리하는지를
          감독하고 있습니다.
        </p>
        <p>
          ③ 위탁업무의 내용이나 수탁자가 변경될 경우에는 지체 없이 개인정보
          처리방침을 통하여 공개하도록 하겠습니다.
        </p>
      </section>

      <section id="rights" className={styles.article}>
        <h2>{title(4)}</h2>
        <p>
          ① 정보주체는 국방컨벤션에 대해 언제든지 개인정보
          열람·정정·삭제·처리정지 요구 등의 권리를 행사할 수 있습니다.
        </p>
        <p>
          ② 제1항에 따른 권리 행사는 국방컨벤션에 대해 『개인정보 보호법
          시행령』 제41조 제1항에 따라 서면, 전자우편, 모사전송(FAX) 등을 통하여
          하실 수 있으며, 국방컨벤션은 이에 대해 지체없이 조치하겠습니다.
        </p>
        <p>
          ③ 제1항에 따른 권리 행사는 정보주체의 법정대리인이나 위임을 받은 자 등
          대리인을 통하여 하실 수 있습니다. 이 경우 『개인정보 보호법 시행규칙』
          별지 제11호 서식에 따른 위임장을 제출하셔야 합니다.
        </p>
        <p>
          ④ 개인정보 열람 및 처리정지 요구는 『개인정보 보호법』 제35조 제5항,
          제37조 제2항에 의하여 제한될 수 있습니다.
        </p>
        <p>
          ⑤ 개인정보의 정정 및 삭제 요구는 다른 법령에서 그 개인정보가 수집
          대상으로 명시되어 있는 경우에는 그 삭제를 요구할 수 없습니다.
        </p>
        <p>
          ⑥ 국방컨벤션은 정보주체 권리에 따른 열람의 요구, 정정, 삭제의 요구,
          처리정지의 요구 시 열람 등 요구를 한 자가 본인이거나 정당한
          대리인인지를 확인합니다.
        </p>
        <p>
          ⑦ 정보주체가 개인정보의 오류 등에 대한 정정 또는 삭제를 요구한 경우에,
          국방컨벤션은 정정 또는 삭제를 완료할 때까지 개인정보를 이용하거나
          제공하지 않습니다.
        </p>

        <h3 className={styles.flowTitle}>
          개인정보 열람, 정정·삭제, 처리정지 청구 시 처리절차
        </h3>
        <div className={styles.flow}>
          <p className={styles.flowStart}>개인정보파일 목록 검색</p>
          <div className={styles.flowCols}>
            <ol className={styles.flowCol}>
              <li>열람 청구</li>
              <li>청구 주체 및 청구 범위 확인</li>
              <li>제한사항 확인 (열람)</li>
              <li>
                결정 통지 (허용/제한/연기) → 열람
                <span>또는 결정 통지 (거부)</span>
              </li>
            </ol>
            <ol className={`${styles.flowCol} ${styles.flowAlt}`}>
              <li>정정·삭제, 처리정지 청구</li>
              <li>청구 주체 및 청구 범위 확인</li>
              <li>제한사항 확인 (정정·삭제, 처리정지)</li>
              <li>
                정정·삭제, 처리정지 결과통지
                <span>
                  또는 정정·삭제, 처리정지 제한사항 통지 (거절, 타법령 관련 등)
                </span>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section id="items" className={styles.article}>
        <h2>{title(5)}</h2>
        <p>① 국방컨벤션은 다음의 개인정보 항목을 처리하고 있습니다.</p>
        <div className={content.tableWrap}>
          <table className={`${content.table} ${content.wide}`}>
            <thead>
              <tr>
                <th>순번</th>
                <th>파일명</th>
                <th>필수항목</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>국방컨벤션 웨딩/연회 예약 및 실시 현황</td>
                <td>이메일, 전화번호, 성명, 주소, 은행 계좌번호</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          ② 우리 홈페이지 서비스 이용 과정에서 아래 개인정보 항목이 자동으로
          생성되어 수집될 수 있습니다.
        </p>
        <ul className={styles.dash}>
          <li>IP 주소, 쿠키, 서비스 이용기록, 방문기록 등</li>
        </ul>
      </section>

      <section id="destruction" className={styles.article}>
        <h2>{title(6)}</h2>
        <p>
          ① 국방컨벤션은 개인정보 보유기간의 경과, 처리목적 달성 등 개인정보가
          불필요하게 되었을 때에는 지체 없이 해당 개인정보를 파기합니다.
        </p>
        <p>② 개인정보 파기 절차 및 방법은 다음과 같습니다.</p>
        <ul className={styles.dash}>
          <li>
            파기 절차: 국방컨벤션은 파기하여야 하는 개인정보(또는
            개인정보파일)의 처리목적이 달성된 경우 또는 보유기간이 경과한 경우
            개인정보 보호책임자의 책임 하에 내부방침에 따라 파기합니다.
          </li>
          <li>
            파기 방법: 국방컨벤션은 전자적 개인정보파일은 재생할 수 없는 기술적
            방법을 사용하여 파기하며, 비전자 개인정보파일은 분쇄기로 분쇄 및
            소각하여 파기합니다.
          </li>
        </ul>
      </section>

      <section id="safety" className={styles.article}>
        <h2>{title(7)}</h2>
        <p>
          ① 국방컨벤션은 개인정보보호법 제29조에 따라 안전성 확보를 위해 다음과
          같은 조치를 하고 있습니다.
        </p>
        <ol className={styles.numbered}>
          <li>
            <strong>개인정보취급자 최소화 교육</strong>: 개인정보를 취급하는
            직원은 반드시 필요한 인원에 한하여 지정·관리하고 있으며, 취급자를
            대상으로 안전한 관리를 위한 교육을 실시하고 있습니다.
          </li>
          <li>
            <strong>개인정보에 대한 접근통제</strong>: 개인정보처리시스템에 대한
            접근권한의 부여·변경·말소를 통하여 개인정보에 대한 접근통제를 위한
            필요한 조치를 하고 있으며 침입 차단 시스템을 이용하여 외부로부터
            무단 접근을 통제하고 있습니다.
          </li>
          <li>
            <strong>접속기록의 보관</strong>: 개인정보처리시스템에 접속한 기록을
            최소 1년 이상 보관·관리하고 있습니다.
          </li>
          <li>
            <strong>개인정보의 암호화</strong>: 개인정보는 암호화를 통해
            안전하게 저장 및 관리되고 있습니다. 또한 중요한 데이터는 저장 및
            전송시 암호화하여 사용하는 등 별도 보안 기능을 사용하고 있습니다.
          </li>
          <li>
            <strong>보안프로그램 설치 및 주기적 점검·갱신</strong>: 해킹이나
            컴퓨터 바이러스 등에 의한 개인정보 유출 및 훼손을 막기 위하여 보안
            프로그램을 설치하고 주기적으로 갱신·점검하고 있습니다.
          </li>
          <li>
            <strong>비인가자에 대한 출입 통제</strong>: 개인정보를 보관하고 있는
            개인정보처리시스템의 물리적 보관 장소를 별도로 두고 이에 대한
            출입통제 절차를 수립·운영하고 있습니다.
          </li>
        </ol>
      </section>

      <section id="cookie" className={styles.article}>
        <h2>{title(8)}</h2>
        <p>
          ① 본 홈페이지는 이용자에게 개별적인 맞춤 서비스를 제공하기 위해
          이용정보를 저장하고 수시로 불러오는 &apos;쿠키(cookie)&apos;를
          사용합니다.
        </p>
        <p>
          ② 쿠키는 웹사이트를 운영하는 데 이용되는 서버(http)가 이용자의 컴퓨터
          브라우저에게 보내는 소량의 정보이며 이용자의 하드디스크에 저장되기도
          합니다.
        </p>
        <ul className={styles.dash}>
          <li>
            쿠키의 사용목적: 이용자가 방문한 각 서비스와 웹사이트들에 대한 방문
            및 이용형태, 인기검색어, 보안접속 여부 등을 파악하여 이용자에게
            최적화된 정보 제공을 위해 사용됩니다.
          </li>
          <li>
            쿠키의 설치·운영 및 거부: 웹브라우저 상단의 도구 &gt; 인터넷옵션
            &gt; 개인정보 메뉴의 옵션 설정을 통해 쿠키 저장을 거부할 수
            있습니다.
          </li>
          <li>
            쿠키저장을 거부할 경우 맞춤형 서비스 이용에 어려움이 발생할 수
            있습니다.
          </li>
        </ul>
      </section>

      <section id="officer" className={styles.article}>
        <h2>{title(9)}</h2>
        <p>
          ① 국방컨벤션은 개인정보 처리에 관한 업무를 총괄해서 책임지고, 개인정보
          처리와 관련한 정보주체의 불만 처리 및 피해구제 등을 위하여 아래와 같이
          개인정보 보호책임자를 지정하고 있습니다.
        </p>
        <div className={content.tableWrap}>
          <table className={`${content.table} ${content.side}`}>
            <tbody>
              <tr>
                <th scope="row">개인정보 보호책임자</th>
                <td>직위: 사장</td>
              </tr>
              <tr>
                <th scope="row">개인정보 보호 담당부서</th>
                <td>국방컨벤션 예약실</td>
              </tr>
              <tr>
                <th scope="row">전화번호 / 팩스번호</th>
                <td>02)748-0707 / 02)749-4113</td>
              </tr>
              <tr>
                <th scope="row">주소</th>
                <td>(우)04383 서울 용산구 용산동3가 1번지 국방컨벤션</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          ② 정보주체께서는 국방컨벤션 서비스를 이용하시면서 발생하는 모든
          개인정보 보호 관련 문의, 불만처리, 피해구제 등에 관한 사항을 개인정보
          보호 담당부서로 문의하실 수 있습니다. 국방컨벤션은 정보주체 문의에
          대해 지체없이 답변 및 처리해 드릴 것입니다.
        </p>
      </section>

      <section id="request" className={styles.article}>
        <h2>{title(10)}</h2>
        <ul className={styles.dash}>
          <li>부서명: 국방컨벤션 예약실</li>
          <li>연락처: 02)748-0707</li>
        </ul>
      </section>

      <section id="remedy" className={styles.article}>
        <h2>{title(11)}</h2>
        <p>
          ① 정보주체는 아래 기관에 대해 개인정보 침해에 대한 피해구제, 상담 등을
          문의하실 수 있습니다.
        </p>
        <ul className={styles.agencies}>
          {AGENCIES.map((agency) => (
            <li key={agency.name}>
              <strong>{agency.name}</strong>
              <a
                href={`https://${agency.site}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {agency.site}
              </a>
              <span>(국번없이) {agency.tel}</span>
            </li>
          ))}
        </ul>
        <p>
          ② 또한, 개인정보의 열람, 정정·삭제, 처리정지 등에 대한 정보주체의
          요구에 대하여 공공기관의 장이 행한 처분 또는 부작위로 인하여 권리 또는
          이익을 침해받은 자는 행정심판법이 정하는 바에 따라 행정심판을 청구할
          수 있습니다.
        </p>
      </section>

      <section id="cctv" className={styles.article}>
        <h2>{title(12)}</h2>
        <p>
          국방컨벤션은 아래와 같이 영상정보처리기기를 설치·운영하고 있습니다.
        </p>
        <div className={content.tableWrap}>
          <table className={`${content.table} ${content.side}`}>
            <tbody>
              {CCTV.map(([label, text]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>{text}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="changes" className={styles.article}>
        <h2>{title(13)}</h2>
        <p>① 이 개인정보처리방침은 2022. 6. 13.부터 적용됩니다.</p>
        <p>② 이전 개인정보 처리방침은 아래와 같습니다.</p>
        <ul className={styles.dash}>
          <li>법 시행일 ~ 2015. 10. 11. 적용 지침</li>
          <li>2015. 10. 12. ~ 2019. 1. 31. 적용 지침</li>
          <li>2019. 2. 1. ~ 2022. 6. 12. 적용 지침</li>
        </ul>
      </section>
    </main>
  );
}
