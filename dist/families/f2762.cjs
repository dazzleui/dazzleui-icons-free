const {createElement}=require("react");
const {LinearFilmVideoDialMin}=require("../icons/LinearFilmVideoDialMin.cjs");
const styles={linear:LinearFilmVideoDialMin};
function DialMin({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DialMin=DialMin;
