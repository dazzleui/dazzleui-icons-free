import {createElement} from "react";
import {LinearFilmVideoPiano} from "../icons/LinearFilmVideoPiano.js";
const styles={linear:LinearFilmVideoPiano};
function Piano({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Piano};
