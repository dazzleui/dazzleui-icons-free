import {createElement} from "react";
import {LinearBusinessGlobeDollar} from "../icons/LinearBusinessGlobeDollar.js";
const styles={linear:LinearBusinessGlobeDollar};
function GlobeDollar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {GlobeDollar};
