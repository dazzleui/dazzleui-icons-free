import {createElement} from "react";
import {LinearFilmVideoCompactDisc} from "../icons/LinearFilmVideoCompactDisc.js";
const styles={linear:LinearFilmVideoCompactDisc};
function CompactDisc({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CompactDisc};
