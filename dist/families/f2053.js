import {createElement} from "react";
import {LinearBusinessSuitcase} from "../icons/LinearBusinessSuitcase.js";
const styles={linear:LinearBusinessSuitcase};
function Suitcase({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Suitcase};
