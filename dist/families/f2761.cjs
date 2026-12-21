const {createElement}=require("react");
const {LinearFilmVideoDialMed}=require("../icons/LinearFilmVideoDialMed.cjs");
const styles={linear:LinearFilmVideoDialMed};
function DialMed({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DialMed=DialMed;
