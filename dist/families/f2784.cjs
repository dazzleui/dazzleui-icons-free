const {createElement}=require("react");
const {LinearFilmVideoSliders}=require("../icons/LinearFilmVideoSliders.cjs");
const styles={linear:LinearFilmVideoSliders};
function Sliders({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Sliders=Sliders;
