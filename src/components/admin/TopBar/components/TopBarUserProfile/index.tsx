import ArrowDown from "@/components/ui/Icons/ArrowDown";
import UserTopBar from "@/components/ui/Icons/UserTopBar";

function TopBarUserProfile() {
  return (
    <div className="flex items-center ">
      <ArrowDown color="#000" size={22} className="ml-2" />
      <p className="hidden xl:flex text-sm font-normal text-neutral-950 ml-1">نام کاربری</p>
      <div className="w-8 h-8 border-2 border-primary-600 rounded-full flex items-center justify-center">
        <UserTopBar color="#000" size={19} />
      </div>
    </div>
  );
}

export default TopBarUserProfile;
