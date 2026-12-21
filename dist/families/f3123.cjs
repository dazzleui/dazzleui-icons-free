const {createElement}=require("react");
const {LinearSecurityBookSection}=require("../icons/LinearSecurityBookSection.cjs");
const styles={linear:LinearSecurityBookSection};
function BookSection({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BookSection=BookSection;
