import {createElement} from "react";
import {LinearFilmVideoDialMed} from "../icons/LinearFilmVideoDialMed.js";
const styles={linear:LinearFilmVideoDialMed};
function DialMed({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DialMed};
