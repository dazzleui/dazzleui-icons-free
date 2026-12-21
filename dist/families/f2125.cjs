const {createElement}=require("react");
const {LinearCodingBracketSquareRight}=require("../icons/LinearCodingBracketSquareRight.cjs");
const styles={linear:LinearCodingBracketSquareRight};
function BracketSquareRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BracketSquareRight=BracketSquareRight;
