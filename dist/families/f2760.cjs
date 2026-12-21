const {createElement}=require("react");
const {LinearFilmVideoDialMedLow}=require("../icons/LinearFilmVideoDialMedLow.cjs");
const styles={linear:LinearFilmVideoDialMedLow};
function DialMedLow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DialMedLow=DialMedLow;
