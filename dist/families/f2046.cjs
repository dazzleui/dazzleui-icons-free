const {createElement}=require("react");
const {LinearBusinessSquareCv}=require("../icons/LinearBusinessSquareCv.cjs");
const styles={linear:LinearBusinessSquareCv};
function SquareCv({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SquareCv=SquareCv;
