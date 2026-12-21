import {createElement} from "react";
import {LinearHalloweenTombstoneBlank} from "../icons/LinearHalloweenTombstoneBlank.js";
const styles={linear:LinearHalloweenTombstoneBlank};
function TombstoneBlank({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TombstoneBlank};
