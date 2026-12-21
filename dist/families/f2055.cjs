const {createElement}=require("react");
const {LinearBusinessTag}=require("../icons/LinearBusinessTag.cjs");
const styles={linear:LinearBusinessTag};
function Tag({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Tag=Tag;
