import Counter from "./Counter";
import Logo from "./Logo";

const Header = () => {
  return (
    <header className="bg-[#fbf5ed] col-[1/3] row-[1/2] border-b-gray-100 shadow-xs flex justify-between items-center px-[28px] py-[0]">
      <Logo />
      <Counter />
    </header>
  );
};

export default Header;
