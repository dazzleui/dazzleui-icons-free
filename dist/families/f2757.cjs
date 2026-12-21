const {createElement}=require("react");
const {LinearFilmVideoDialHigh}=require("../icons/LinearFilmVideoDialHigh.cjs");
const styles={linear:LinearFilmVideoDialHigh};
function DialHigh({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DialHigh=DialHigh;
