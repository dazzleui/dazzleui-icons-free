import {createElement} from "react";
import {LinearBuildingsShop} from "../icons/LinearBuildingsShop.js";
const styles={linear:LinearBuildingsShop};
function Shop({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Shop};
