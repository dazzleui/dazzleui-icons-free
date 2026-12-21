import {createElement} from "react";
import {LinearFilmVideoCircleWaveformLines} from "../icons/LinearFilmVideoCircleWaveformLines.js";
const styles={linear:LinearFilmVideoCircleWaveformLines};
function CircleWaveformLines({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CircleWaveformLines};
