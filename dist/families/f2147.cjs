const {createElement}=require("react");
const {LinearCodingSquareCode}=require("../icons/LinearCodingSquareCode.cjs");
const styles={linear:LinearCodingSquareCode};
function SquareCode({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SquareCode=SquareCode;
