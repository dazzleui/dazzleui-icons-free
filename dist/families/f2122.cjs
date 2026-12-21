const {createElement}=require("react");
const {LinearCodingBracketCurly}=require("../icons/LinearCodingBracketCurly.cjs");
const styles={linear:LinearCodingBracketCurly};
function BracketCurly({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BracketCurly=BracketCurly;
