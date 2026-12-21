const {createElement}=require("react");
const {LinearCodingBracketsCurly}=require("../icons/LinearCodingBracketsCurly.cjs");
const styles={linear:LinearCodingBracketsCurly};
function BracketsCurly({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BracketsCurly=BracketsCurly;
