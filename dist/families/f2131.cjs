const {createElement}=require("react");
const {LinearCodingCodeAlt}=require("../icons/LinearCodingCodeAlt.cjs");
const styles={linear:LinearCodingCodeAlt};
function CodeAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CodeAlt=CodeAlt;
