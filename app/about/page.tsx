import { Image } from "@heroui/image";

import { title } from "@/components/primitives";

export default function AboutPage() {
  return (
    <div>
      <h1 className={title()}>Popular Designs!</h1>
      <p>The look of the hoodie to make you even more brlliant.</p>
      <div className="flex gap-8 justify-center mt-8">
        <Image alt="hoodie" src="/hoodie15.png" width={400} />
        <Image alt="hoodie" src="/hoodie16.png" width={400} />
      </div>
      <div className="flex gap-8 justify-center mt-8">
        <Image alt="hoodie" src="/hoodiep7.png" width={400} />
        <Image alt="hoodie" src="/hoodiep8.png" width={400} />
      </div>
    </div>
  );
}
