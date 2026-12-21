const {createElement}=require("react");
const {LinearFilmVideoDialOff}=require("../icons/LinearFilmVideoDialOff.cjs");
const styles={linear:LinearFilmVideoDialOff};
function DialOff({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DialOff=DialOff;
