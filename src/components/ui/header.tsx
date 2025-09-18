import Logo from '../../../public/logo';

const Header = () => {
  return (
    <div className="flex justify-center items-center w-full h-40">
      <div className="flex justify-center items-end gap-2">
        <Logo />
        <h1 className="text-[#fe3736] font-extrabold text-5xl align-middle">acon</h1>
      </div>
    </div>
  )
}

export default Header;
