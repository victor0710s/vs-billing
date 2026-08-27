import { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faMagnifyingGlass
} from "@fortawesome/free-solid-svg-icons";

export function SearchBox() {
  const [search, setSearch] = useState("");

  return (
    <div className="relative">
      <FontAwesomeIcon
        icon={faMagnifyingGlass}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <input
        type="text"
        placeholder="Pesquisar..."
        className="rounded-xl border border-gray-400 py-1 pl-10 pr-4 outline-none"
      />
    </div>
  )
}