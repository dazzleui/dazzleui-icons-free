const {createElement}=require("react");
const {LinearCodingBracketSquare}=require("../icons/LinearCodingBracketSquare.cjs");
const styles={linear:LinearCodingBracketSquare};
function BracketSquare({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BracketSquare=BracketSquare;
