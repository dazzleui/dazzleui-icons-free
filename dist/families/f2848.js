import {createElement} from "react";
import {LinearHalloweenTombstone} from "../icons/LinearHalloweenTombstone.js";
const styles={linear:LinearHalloweenTombstone};
function Tombstone({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Tombstone};
