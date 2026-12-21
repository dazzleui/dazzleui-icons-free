const {createElement}=require("react");
const {LinearCodingBracketRoundRight}=require("../icons/LinearCodingBracketRoundRight.cjs");
const styles={linear:LinearCodingBracketRoundRight};
function BracketRoundRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BracketRoundRight=BracketRoundRight;
