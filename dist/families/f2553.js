import {createElement} from "react";
import {LinearEducationDna} from "../icons/LinearEducationDna.js";
const styles={linear:LinearEducationDna};
function Dna({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Dna};
