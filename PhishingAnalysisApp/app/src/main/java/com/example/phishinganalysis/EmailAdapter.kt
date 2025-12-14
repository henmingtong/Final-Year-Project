package com.example.phishinganalysisapp  // 替换为你的包名

import com.example.phishinganalysisapp.RawGmailMessage
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView
import com.example.phishinganalysisapp.R

class EmailAdapter(
    private var emails: List<RawGmailMessage>,
    private val listener: OnEmailClickListener
) : RecyclerView.Adapter<EmailAdapter.ViewHolder>() {

    interface OnEmailClickListener {
        fun onEmailClick(messageId: String)
    }

    class ViewHolder(view: View) : RecyclerView.ViewHolder(view) {
        val tvSubject: TextView = view.findViewById(R.id.tvSubject)
        val tvFrom: TextView = view.findViewById(R.id.tvFrom)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): ViewHolder {
        val view = LayoutInflater.from(parent.context)
            .inflate(R.layout.item_email, parent, false)
        return ViewHolder(view)
    }

    override fun onBindViewHolder(holder: ViewHolder, position: Int) {
        val msg = emails[position]

        holder.itemView.setOnClickListener {
            listener.onEmailClick(msg.id)
        }

        holder.tvSubject.text = msg.snippet ?: "邮件 ${position + 1}"
        holder.tvFrom.text = msg.from ?: "发件人未知"
    }

    override fun getItemCount() = emails.size

    fun updateEmails(newEmails: List<RawGmailMessage>) {
        emails = newEmails
        notifyDataSetChanged()
    }
}
