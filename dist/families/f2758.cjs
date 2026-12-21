const {createElement}=require("react");
const {LinearFilmVideoDialLow}=require("../icons/LinearFilmVideoDialLow.cjs");
const styles={linear:LinearFilmVideoDialLow};
function DialLow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DialLow=DialLow;
