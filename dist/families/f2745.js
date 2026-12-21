import {createElement} from "react";
import {LinearFilmVideoCassetteTape} from "../icons/LinearFilmVideoCassetteTape.js";
const styles={linear:LinearFilmVideoCassetteTape};
function CassetteTape({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CassetteTape};
