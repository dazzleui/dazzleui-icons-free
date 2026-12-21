import {createElement} from "react";
import {LinearBuildingsHouseChimneyUser} from "../icons/LinearBuildingsHouseChimneyUser.js";
const styles={linear:LinearBuildingsHouseChimneyUser};
function HouseChimneyUser({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HouseChimneyUser};
