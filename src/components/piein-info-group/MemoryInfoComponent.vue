<template>

    <div class="main">
        <div class="base-info">
            <div class="head">基础信息</div>
            <div class="base-info-box">
                <span class="text">可用内存</span>
                <span class="value">{{ (obj.可用内存/1024/1024).toFixed(2) }}MB</span>
            </div>
            <div class="base-info-box">
                <span class="text">已用内存</span>
                <span class="value">{{ (obj.已用内存/1024/1024).toFixed(2) }}MB</span>
            </div>
        </div>

        <el-collapse v-model="activeNames">
            <el-collapse-item title="内存占用TOP5的进程信息" name="1">
                <el-table
                    :data="tableData"
                    style="width: 100%">
                    <el-table-column
                        prop="进程名称"
                        label="进程名称"
                        width="150">
                    </el-table-column>
                    <el-table-column
                        prop="内存使用率"
                        label="内存使用率"
                        width="100">
                    </el-table-column>
                    <el-table-column
                        prop="操作"
                        label="操作">
                    </el-table-column>
                </el-table>
            </el-collapse-item>
        </el-collapse>
    </div>

    

</template>

<script>
export default {
    props:{
        obj:{
            type:Object,
        }
    },
    data(){
        return{
            activeNames: [],
            tableData: []
        }
    },
    watch:{
        obj(newValue){
            this.tableData=[]
            newValue.内存占用Top5进程.forEach(item=>{
                this.tableData.push({
                    进程名称:item.进程名称,
                    内存使用率:item.内存使用率,
                    操作:"结束"
                })
            })
        }
    }

}
</script>

<style scoped>
.base-info{
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 10px;
}
.head{
    font-size: 13px;
    margin-left: -10px;
}
.base-info-box{
    display: flex;
    justify-content: space-between;
}
</style>