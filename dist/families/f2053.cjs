const {createElement}=require("react");
const {LinearBusinessSuitcase}=require("../icons/LinearBusinessSuitcase.cjs");
const styles={linear:LinearBusinessSuitcase};
function Suitcase({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Suitcase=Suitcase;
