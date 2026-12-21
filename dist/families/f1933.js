import {createElement} from "react";
import {LinearBuildingsCastle} from "../icons/LinearBuildingsCastle.js";
const styles={linear:LinearBuildingsCastle};
function Castle({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Castle};
