const {createElement}=require("react");
const {LinearCodingBracketCurlyRight}=require("../icons/LinearCodingBracketCurlyRight.cjs");
const styles={linear:LinearCodingBracketCurlyRight};
function BracketCurlyRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BracketCurlyRight=BracketCurlyRight;
