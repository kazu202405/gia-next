import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  alternates: { canonical: "/privacy" },
};

function PolicySection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-bold text-gray-900">{title}</h2>
      {children}
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white pt-24 pb-16">
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">プライバシーポリシー</h1>
        <div className="space-y-8 text-[15px] leading-8 text-gray-700">
          <p>
            株式会社グローバル・インフォメーション・アカデミー（以下「当社」）は、当社ウェブサイト（gia2018.com）および同サイトを通じて提供する会員サービス、お申し込み、お問い合わせ（以下「本サービス」）における個人情報の取扱いを、以下のとおり定めます。
          </p>

          <PolicySection title="1. 個人情報の取扱事業者">
            <p>
              株式会社グローバル・インフォメーション・アカデミー<br />
              〒541-0056 大阪府大阪市中央区久太郎町1丁目7番11号<br />
              代表者の氏名は<a href="/company" className="underline underline-offset-4">会社概要</a>をご確認ください。
            </p>
          </PolicySection>

          <PolicySection title="2. 取得する情報">
            <p>当社は、ご利用の機能に応じて、次の情報を取得します。</p>
            <ul className="list-disc space-y-1 pl-6">
              <li>会員登録時の氏名、メールアドレス、ログインに必要な認証情報</li>
              <li>申込み時に入力された招待コードや参加情報、会員サービスに登録された情報や利用履歴</li>
              <li>お問い合わせ時にご提供いただく連絡先、相談内容、当社とのやり取りの記録</li>
              <li>契約プラン、申込み・解約の履歴、決済の結果や取引ID</li>
              <li>アクセス時のIPアドレス、ブラウザの種類、アクセス日時、Cookie等の情報</li>
            </ul>
            <p>
              クレジットカード番号などの決済情報は、決済画面でStripeが取得します。当社は、取引IDや決済結果など、契約や請求の管理に必要な情報をStripeから受け取ります。
            </p>
          </PolicySection>

          <PolicySection title="3. 利用目的">
            <ul className="list-disc space-y-1 pl-6">
              <li>会員登録、本人確認、ログイン認証および本サービスの提供</li>
              <li>サービスやイベントへのお申し込みの受付と運営に必要なご連絡</li>
              <li>契約、決済、請求、更新、解約および返金の管理</li>
              <li>ご相談、お問い合わせ、ご意見および苦情への対応</li>
              <li>利用状況の把握、本サービスの改善、不具合の調査および不正利用の防止</li>
              <li>法令に基づく対応および権利の行使や保護</li>
            </ul>
          </PolicySection>

          <PolicySection title="4. 第三者への提供と外部サービス">
            <p>当社は、ご本人の同意がある場合または法令で認められる場合を除き、個人データを第三者に提供しません。</p>
            <p>
              利用目的の達成に必要な範囲で、認証・データ管理にSupabase、決済・請求にStripeなどの外部サービスを利用します。個人データの取扱いを委託する場合は、委託先を必要かつ適切に監督します。国外で取り扱われる場合は、取扱いの形態に応じて、法令に従い必要な保護措置や手続を講じます。
            </p>
            <p>LINEでお問い合わせいただく際は、LINEのサービスにおける情報の取扱いも適用されます。</p>
          </PolicySection>

          <PolicySection title="5. Cookie等の利用">
            <p>
              当社は、ログイン状態の維持や本サービスの安定した運営のためにCookie等を使用します。ブラウザの設定でCookieの保存を制限できます。その場合、ログインなど一部の機能が利用できなくなることがあります。
            </p>
          </PolicySection>

          <PolicySection title="6. 安全管理と保存期間">
            <p>
              当社は、アクセス権限の管理や通信の暗号化など、個人データの漏えい、滅失または毀損を防ぐために必要かつ適切な措置を講じます。安全管理措置の詳細をご希望の場合は、下記の窓口までお問い合わせください。
            </p>
            <p>個人情報は、利用目的の達成や法令上の義務のために必要な期間にわたり保管します。保管する必要がなくなった個人データは、遅滞なく消去するよう努めます。</p>
          </PolicySection>

          <PolicySection title="7. 開示・訂正・利用停止等のご請求">
            <p>
              ご本人または代理人は、法令に基づき、保有個人データの利用目的の通知、保有個人データや第三者提供記録の開示、内容の訂正・追加・削除、利用の停止・消去、第三者への提供の停止を請求できます。
            </p>
            <p>
              ご希望の場合は、下記の窓口へご請求の内容をお知らせください。本人または代理人であることの確認方法など、必要な手続をご案内し、確認のうえ法令に従って対応します。
            </p>
          </PolicySection>

          <PolicySection title="8. お問い合わせ窓口">
            <p>
              個人情報の取扱いに関するお問い合わせ、開示等のご請求、苦情のお申し出は、<Link href="/tokushoho" className="underline underline-offset-4">特定商取引法に基づく表記</Link>に記載のメールアドレスまでご連絡ください。
            </p>
          </PolicySection>

          <PolicySection title="9. 本ポリシーの変更">
            <p>本ポリシーを変更する場合は、このページでお知らせします。法令上、個別の通知や同意が必要な場合は、所定の手続を行います。</p>
          </PolicySection>
        </div>
      </article>
    </div>
  );
}
