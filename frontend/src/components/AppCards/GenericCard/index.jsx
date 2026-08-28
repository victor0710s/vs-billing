export function GenericCard({ props }) {
  return (
    <div className="flex-1 flex bg-gray-200 rounded-xl p-5 items-start justify-between">
      <div>
        <h4 className="font-normal text-gray-500">{props.title}</h4>
        <p className="text-xl font-extrabold">{props.value}</p>
        <p className="text-sm text-green-600">{props.resume}</p>
      </div>
      <div className="bg-gray-300/80 rounded-xl p-2">
        <p className="text-xl">{props.icon}</p>
      </div>
    </div>
  )
}