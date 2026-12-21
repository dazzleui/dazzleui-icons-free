const {createElement}=require("react");
const {LinearBusinessUniversity}=require("../icons/LinearBusinessUniversity.cjs");
const styles={linear:LinearBusinessUniversity};
function University({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.University=University;
