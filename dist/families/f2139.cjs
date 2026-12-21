const {createElement}=require("react");
const {LinearCodingCode}=require("../icons/LinearCodingCode.cjs");
const styles={linear:LinearCodingCode};
function Code({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Code=Code;
