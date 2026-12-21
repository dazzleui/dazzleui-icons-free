import {createElement} from "react";
import {LinearBuildingsVihara} from "../icons/LinearBuildingsVihara.js";
const styles={linear:LinearBuildingsVihara};
function Vihara({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Vihara};
