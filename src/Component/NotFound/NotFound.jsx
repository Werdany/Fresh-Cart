import img from "../../assets/images/error.svg";
export default function NotFound() {
  return (
    <div className="w-full h-72">
      <img className="mx-auto p-5" src={img} alt="Error 404" />
    </div>
  );
}
