const {createElement}=require("react");
const {LinearEducationBookOpen}=require("../icons/LinearEducationBookOpen.cjs");
const styles={linear:LinearEducationBookOpen};
function BookOpen({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BookOpen=BookOpen;
