const {createElement}=require("react");
const {LinearFilmVideoDialMax}=require("../icons/LinearFilmVideoDialMax.cjs");
const styles={linear:LinearFilmVideoDialMax};
function DialMax({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DialMax=DialMax;
