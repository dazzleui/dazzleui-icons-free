const {createElement}=require("react");
const {LinearFilmVideoCircleWaveformLines}=require("../icons/LinearFilmVideoCircleWaveformLines.cjs");
const styles={linear:LinearFilmVideoCircleWaveformLines};
function CircleWaveformLines({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CircleWaveformLines=CircleWaveformLines;
